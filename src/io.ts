import { constants } from "node:fs";
import { lstat, mkdir, open, readFile, readdir, realpath, rename, rm, stat, writeFile } from "node:fs/promises";
import { basename, dirname, join, resolve } from "node:path";

export const STATE_DIR = ".icstack";

export async function pathExists(path: string): Promise<boolean> {
  try {
    await stat(path);
    return true;
  } catch {
    return false;
  }
}

export async function isSymlink(path: string): Promise<boolean> {
  try {
    return (await lstat(path)).isSymbolicLink();
  } catch {
    return false;
  }
}

export async function ensureDir(path: string): Promise<void> {
  await mkdir(path, { recursive: true });
}

function containingStateDirectory(path: string): string | null {
  let cursor = resolve(path);
  while (true) {
    if (basename(cursor) === STATE_DIR) return cursor;
    const parent = dirname(cursor);
    if (parent === cursor) return null;
    cursor = parent;
  }
}

export async function assertSafeStatePath(path: string): Promise<void> {
  const stateDirectory = containingStateDirectory(path);
  if (!stateDirectory) return;
  let metadata;
  try {
    metadata = await lstat(stateDirectory);
  } catch (error) {
    if (missingPath(error)) return;
    throw error;
  }
  if (metadata.isSymbolicLink() || !metadata.isDirectory()) {
    throw new Error(`Project state directory must be a real directory and not a symbolic link: ${stateDirectory}`);
  }
  const projectRoot = dirname(stateDirectory);
  const [canonicalProjectRoot, canonicalStateDirectory] = await Promise.all([
    realpath(projectRoot),
    realpath(stateDirectory),
  ]);
  if (canonicalStateDirectory !== join(canonicalProjectRoot, STATE_DIR)) {
    throw new Error(`Project state directory resolves outside its project root: ${stateDirectory}`);
  }
}

export async function readJson<T>(path: string): Promise<T> {
  await assertSafeStatePath(path);
  if (containingStateDirectory(path)) await regularFileIdentity(path);
  const raw = await readFile(path, "utf8");
  return JSON.parse(raw) as T;
}

export async function writeJsonAtomic(path: string, value: unknown): Promise<void> {
  await assertSafeStatePath(path);
  if (containingStateDirectory(path)) await regularFileIdentity(path);
  await ensureDir(dirname(path));
  const temporary = `${path}.tmp-${process.pid}-${crypto.randomUUID()}`;
  await writeFile(temporary, `${JSON.stringify(value, null, 2)}\n`, { mode: 0o600 });
  await rename(temporary, path);
}

interface FileIdentity {
  device: string;
  inode: string;
}

function ledgerTypeError(path: string): Error {
  return new Error(`Ledger path must be a regular file and not a symbolic link: ${path}`);
}

function missingPath(error: unknown): boolean {
  return error instanceof Error && "code" in error && error.code === "ENOENT";
}

function noFollowRejection(error: unknown): boolean {
  return error instanceof Error && "code" in error && ["ELOOP", "EFTYPE", "EISDIR"].includes(String(error.code));
}

async function regularFileIdentity(path: string): Promise<FileIdentity | null> {
  try {
    const metadata = await lstat(path);
    if (metadata.isSymbolicLink() || !metadata.isFile()) throw ledgerTypeError(path);
    return { device: String(metadata.dev), inode: String(metadata.ino) };
  } catch (error) {
    if (missingPath(error)) return null;
    throw error;
  }
}

function sameFile(left: FileIdentity | null, right: FileIdentity | null): boolean {
  return left === null
    ? right === null
    : right !== null && left.device === right.device && left.inode === right.inode;
}

export async function appendJsonLine(path: string, value: unknown): Promise<void> {
  await assertSafeStatePath(path);
  await ensureDir(dirname(path));
  const expected = await regularFileIdentity(path);
  let handle;
  try {
    handle = await open(
      path,
      constants.O_APPEND | constants.O_CREAT | constants.O_WRONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK,
      0o600,
    );
  } catch (error) {
    if (noFollowRejection(error)) throw ledgerTypeError(path);
    throw error;
  }
  try {
    const opened = await handle.stat();
    if (!opened.isFile()) throw ledgerTypeError(path);
    const actual = await regularFileIdentity(path);
    const openedIdentity = { device: String(opened.dev), inode: String(opened.ino) };
    if (!sameFile(expected, null) && !sameFile(expected, openedIdentity)) {
      throw new Error(`Ledger path changed while it was being opened: ${path}`);
    }
    if (!sameFile(openedIdentity, actual)) {
      throw new Error(`Ledger path changed while it was being opened: ${path}`);
    }
    await handle.appendFile(`${JSON.stringify(value)}\n`, "utf8");
  } finally {
    await handle.close();
  }
}

export async function readJsonLines<T>(path: string): Promise<T[]> {
  await assertSafeStatePath(path);
  if ((await regularFileIdentity(path)) === null) return [];
  const raw = await readFile(path, "utf8");
  const records: T[] = [];
  for (const line of raw.split("\n")) {
    if (!line.trim()) continue;
    records.push(JSON.parse(line) as T);
  }
  return records;
}

export async function rewriteJsonLines<T>(path: string, records: T[]): Promise<void> {
  await assertSafeStatePath(path);
  await ensureDir(dirname(path));
  const original = await regularFileIdentity(path);
  const text = records.length === 0 ? "" : `${records.map((record) => JSON.stringify(record)).join("\n")}\n`;
  const temporary = `${path}.tmp-${process.pid}-${crypto.randomUUID()}`;
  let temporaryExists = false;
  try {
    const handle = await open(
      temporary,
      constants.O_CREAT | constants.O_EXCL | constants.O_WRONLY | constants.O_NOFOLLOW,
      0o600,
    );
    temporaryExists = true;
    try {
      const opened = await handle.stat();
      if (!opened.isFile()) throw ledgerTypeError(temporary);
      await handle.writeFile(text, "utf8");
    } finally {
      await handle.close();
    }
    const current = await regularFileIdentity(path);
    if (!sameFile(original, current)) {
      throw new Error(`Ledger path changed while it was being rewritten: ${path}`);
    }
    await rename(temporary, path);
    temporaryExists = false;
  } finally {
    if (temporaryExists) await rm(temporary, { force: true });
  }
}

export async function findProjectRoot(start = process.cwd()): Promise<string | null> {
  let cursor = resolve(start);
  while (true) {
    const projectFile = join(cursor, STATE_DIR, "project.json");
    try {
      await assertSafeStatePath(projectFile);
      if ((await regularFileIdentity(projectFile)) !== null) return cursor;
    } catch {
      // An unsafe state root is not a project marker and must never be followed.
    }
    const parent = dirname(cursor);
    if (parent === cursor) return null;
    cursor = parent;
  }
}

export async function requireProjectRoot(start = process.cwd()): Promise<string> {
  const root = await findProjectRoot(start);
  if (!root) throw new Error("No .icstack project found. Run `icstack init <name>` first.");
  return root;
}

export async function findPackageRoot(start: string): Promise<string> {
  let cursor = resolve(start);
  while (true) {
    if (await pathExists(join(cursor, "package.json")) && await pathExists(join(cursor, "skills"))) return cursor;
    const parent = dirname(cursor);
    if (parent === cursor) throw new Error("Could not locate the icstack package root.");
    cursor = parent;
  }
}

export async function listDirectories(path: string): Promise<string[]> {
  const entries = await readdir(path, { withFileTypes: true });
  return entries.filter((entry) => entry.isDirectory() || entry.isSymbolicLink()).map((entry) => entry.name).sort();
}

export async function resolved(path: string): Promise<string> {
  return realpath(path);
}
