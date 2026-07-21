import { cp, lstat, mkdir, readFile, readlink, readdir, rename, rm, stat, symlink, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { homedir } from "node:os";
import { basename, dirname, join, resolve } from "node:path";
import { isSymlink, pathExists, resolved } from "./io.ts";

export const HOSTS = ["codex", "claude"] as const;
export const MINIMUM_BUN_VERSION = "1.2.0";
export type Host = (typeof HOSTS)[number];
export type HostSelection = Host | "all";

export interface InstallResult {
  host: Host;
  target: string;
  installed: string[];
  skipped: string[];
}

export interface DoctorResult {
  ok: boolean;
  package_root: string;
  bun: string | null;
  skill_count: number;
  hosts: Array<{ host: Host; installed: number; missing: number; target: string }>;
  problems: string[];
}

function hostRoot(host: Host, userHome: string): string {
  return host === "codex" ? join(userHome, ".agents", "skills") : join(userHome, ".claude", "skills");
}

function selectedHosts(selection: HostSelection): Host[] {
  return selection === "all" ? [...HOSTS] : [selection];
}

function normalizedHome(value?: string): string {
  const candidate = value ?? homedir();
  if (candidate.trim().length === 0) throw new Error("Home directory must not be empty.");
  return resolve(candidate);
}

export async function listSkillNames(packageRoot: string): Promise<string[]> {
  const skillsRoot = join(packageRoot, "skills");
  const entries = await readdir(skillsRoot, { withFileTypes: true });
  const names: string[] = [];
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    if (await pathExists(join(skillsRoot, entry.name, "SKILL.md"))) names.push(entry.name);
  }
  return names.sort();
}

interface InstallMarker {
  owner: "icstack";
  package_root: string;
  installed_at: string;
}

async function isOwnedCopy(path: string): Promise<boolean> {
  try {
    const marker = JSON.parse(await readFile(join(path, ".icstack-install.json"), "utf8")) as InstallMarker;
    return marker.owner === "icstack";
  } catch {
    return false;
  }
}

async function isCurrentOwnedCopy(path: string, packageRoot: string): Promise<boolean> {
  try {
    const marker = JSON.parse(await readFile(join(path, ".icstack-install.json"), "utf8")) as InstallMarker;
    if (marker.owner !== "icstack" || !marker.package_root) return false;
    const [markedRoot, currentRoot] = await Promise.all([
      resolved(marker.package_root).catch(() => resolve(marker.package_root)),
      resolved(packageRoot).catch(() => resolve(packageRoot)),
    ]);
    return markedRoot === currentRoot;
  } catch {
    return false;
  }
}

async function isIcstackPackageRoot(path: string): Promise<boolean> {
  try {
    const metadata = JSON.parse(await readFile(join(path, "package.json"), "utf8")) as { name?: string };
    return metadata.name === "icstack";
  } catch {
    return false;
  }
}

async function isOwnedSkillLink(path: string): Promise<boolean> {
  if (!(await isSymlink(path))) return false;
  try {
    const target = await resolved(path);
    return basename(dirname(target)) === "skills"
      && basename(target) === basename(path)
      && await isIcstackPackageRoot(dirname(dirname(target)));
  } catch {
    return false;
  }
}

async function isCurrentSkillLink(path: string, packageRoot: string): Promise<boolean> {
  if (!(await isSymlink(path))) return false;
  try {
    const [target, source] = await Promise.all([
      resolved(path),
      resolved(join(packageRoot, "skills", basename(path))),
    ]);
    return target === source;
  } catch {
    return false;
  }
}

async function isOwnedCliLink(path: string): Promise<boolean> {
  if (!(await isSymlink(path))) return false;
  try {
    const target = await resolved(path);
    return basename(dirname(target)) === "bin"
      && basename(target) === "icstack"
      && await isIcstackPackageRoot(dirname(dirname(target)));
  } catch {
    return false;
  }
}

async function isCurrentCliLink(path: string, packageRoot: string): Promise<boolean> {
  if (!(await isSymlink(path))) return false;
  try {
    const [target, source] = await Promise.all([
      resolved(path),
      resolved(join(packageRoot, "bin", "icstack")),
    ]);
    return target === source;
  } catch {
    return false;
  }
}

function fileErrorCode(error: unknown): string | null {
  return typeof error === "object" && error !== null && "code" in error
    ? String((error as { code?: unknown }).code ?? "")
    : null;
}

async function assertDirectoryChain(path: string): Promise<void> {
  const chain: string[] = [];
  let cursor = resolve(path);
  while (true) {
    chain.push(cursor);
    const parent = dirname(cursor);
    if (parent === cursor) break;
    cursor = parent;
  }
  for (const entryPath of chain.reverse()) {
    let entry;
    try {
      entry = await lstat(entryPath);
    } catch (error) {
      if (fileErrorCode(error) === "ENOENT") continue;
      throw new Error(`Install parent cannot be inspected as a directory: ${entryPath}`);
    }
    if (entry.isDirectory()) continue;
    if (entry.isSymbolicLink()) {
      try {
        if ((await stat(entryPath)).isDirectory()) continue;
      } catch {
        // Use the common fail-closed error below.
      }
    }
    throw new Error(`Install parent is not a directory: ${entryPath}`);
  }
}

interface InstallMutation {
  target: string;
  backup: string | null;
}

const ROUTING_START = "<!-- icstack-routing:start -->";
const ROUTING_END = "<!-- icstack-routing:end -->";

function routingPath(host: Host, userHome: string): string {
  return host === "codex"
    ? join(userHome, ".codex", "AGENTS.md")
    : join(userHome, ".claude", "CLAUDE.md");
}

export function routingBlock(host: Host): string {
  const invoke = host === "codex" ? "$" : "/";
  return `${ROUTING_START}
## Inner Company Stack routing

Keep Inner Company work in one continuous conversation. When a request matches an
installed Inner Company skill, run it yourself and return control to
\`${invoke}unleash\`; never ask the user to type the receiving skill.

First-turn fast paths:

- If the user asks to find their STARS, strengths, or unusual founder resources and
  has not supplied a concrete example yet, do not announce a skill, read files,
  inspect memory, or call tools. Reply only: "Let's find the resources you can
  actually use, not write a résumé. What's one thing you've done repeatedly that
  produced a result you can point to?" After the answer, continue with
  the quiet interview loop below in the same conversation.
- If the user supplies only a raw product category or company idea, do not announce a
  skill, inspect state, or call tools before the first question. State briefly that a
  category is not yet a customer problem, then ask for one reachable person whose
  current alternative leaves something important unsatisfied. Continue with
  \`${invoke}unleash\` after the answer.

For all later turns, invoke the narrowest relevant specialist. Ask one important
question at a time, use the answer on the next turn, stop questioning when the
bottleneck is clear, and then do the work. Do not print routing receipts, motivational
filler, or STATUS/HANDOFF blocks while waiting for an answer.

While an early diagnostic or STARS interview is still waiting for answers, keep the
loop inline and quiet: do not announce routing, read a skill file, inspect memory, or
call tools merely to ask the next question. For STARS, reflect the strongest concrete
fact in one sentence, then ask one short question for the most decision-changing
missing proof or resource. Load \`${invoke}unleash-stars\` only when research,
verification, persistence, ranking, or artifact creation is due. Load another
specialist only when its real work is due.
${ROUTING_END}`;
}

function replaceRoutingBlock(contents: string, block: string | null): string {
  const start = contents.indexOf(ROUTING_START);
  const end = contents.indexOf(ROUTING_END);
  let retained = contents;
  if (start >= 0 || end >= 0) {
    if (start < 0 || end < start) throw new Error("Malformed icstack routing block.");
    retained = `${contents.slice(0, start)}${contents.slice(end + ROUTING_END.length)}`;
  }
  retained = retained.trimEnd();
  if (!block) return retained.length === 0 ? "" : `${retained}\n`;
  return retained.length === 0 ? `${block}\n` : `${retained}\n\n${block}\n`;
}

async function assertRoutingTargetAvailable(path: string): Promise<void> {
  if (!(await pathExists(path)) && !(await isSymlink(path))) return;
  const entry = await lstat(path);
  if (!entry.isFile() || entry.isSymbolicLink()) {
    throw new Error(`Routing target is not a regular file: ${path}`);
  }
  replaceRoutingBlock(await readFile(path, "utf8"), routingBlock("codex"));
}

async function installRouting(host: Host, userHome: string, mutations: InstallMutation[]): Promise<void> {
  const target = routingPath(host, userHome);
  const previous = await pathExists(target) ? await readFile(target, "utf8") : "";
  const next = replaceRoutingBlock(previous, routingBlock(host));
  if (previous === next) return;
  await mkdir(dirname(target), { recursive: true });
  await prepareTargetMutation(target, mutations);
  await writeFile(target, next, { mode: 0o600 });
}

async function removeRouting(host: Host, userHome: string): Promise<void> {
  const target = routingPath(host, userHome);
  if (!(await pathExists(target))) return;
  const entry = await lstat(target);
  if (!entry.isFile() || entry.isSymbolicLink()) return;
  const previous = await readFile(target, "utf8");
  const next = replaceRoutingBlock(previous, null);
  if (next !== previous) await writeFile(target, next, { mode: 0o600 });
}

async function hasRouting(host: Host, userHome: string): Promise<boolean> {
  const target = routingPath(host, userHome);
  if (!(await pathExists(target))) return false;
  try {
    return (await readFile(target, "utf8")).includes(routingBlock(host));
  } catch {
    return false;
  }
}

function backupPath(target: string): string {
  return join(dirname(target), `.${basename(target)}.icstack-backup-${crypto.randomUUID()}`);
}

async function prepareTargetMutation(target: string, mutations: InstallMutation[]): Promise<void> {
  const exists = await pathExists(target) || await isSymlink(target);
  if (!exists) {
    mutations.push({ target, backup: null });
    return;
  }
  const backup = backupPath(target);
  await rename(target, backup);
  mutations.push({ target, backup });
}

async function rollbackInstall(mutations: InstallMutation[]): Promise<string[]> {
  const failures: string[] = [];
  for (const mutation of [...mutations].reverse()) {
    try {
      await rm(mutation.target, { recursive: true, force: true });
      if (mutation.backup) await rename(mutation.backup, mutation.target);
    } catch (error) {
      failures.push(`${mutation.target}: ${error instanceof Error ? error.message : String(error)}`);
    }
  }
  return failures;
}

async function discardBackups(mutations: InstallMutation[]): Promise<void> {
  for (const mutation of mutations) {
    if (!mutation.backup) continue;
    try {
      await rm(mutation.backup, { recursive: true, force: true });
    } catch {
      // Installation has committed. A stale private backup is safer than
      // rolling back and potentially deleting replacements whose backups were
      // already discarded.
    }
  }
}

async function assertSkillTargetAvailable(path: string, packageRoot: string): Promise<void> {
  if (!(await pathExists(path)) && !(await isSymlink(path))) return;
  if (await isOwnedSkillLink(path) || await isOwnedCopy(path)) return;
  throw new Error(`Install target already exists and is not owned by icstack: ${path}`);
}

async function assertCliTargetAvailable(path: string, packageRoot: string): Promise<void> {
  if (!(await pathExists(path)) && !(await isSymlink(path))) return;
  if (await isCurrentCliLink(path, packageRoot) || await isOwnedCliLink(path)) return;
  throw new Error(`CLI target already exists and is not owned by icstack: ${path}`);
}

const INSTALL_MARKER = ".icstack-install.json";

async function skillPayloadManifest(root: string): Promise<string[] | null> {
  const manifest: string[] = [];
  try {
    async function walk(directory: string, relativeDirectory: string): Promise<void> {
      const entries = await readdir(directory, { withFileTypes: true });
      entries.sort((left, right) => left.name.localeCompare(right.name));
      for (const entry of entries) {
        const relativePath = relativeDirectory ? join(relativeDirectory, entry.name) : entry.name;
        if (relativePath === INSTALL_MARKER) continue;
        const fullPath = join(directory, entry.name);
        if (entry.isDirectory()) {
          await walk(fullPath, relativePath);
        } else if (entry.isFile()) {
          const digest = createHash("sha256").update(await readFile(fullPath)).digest("hex");
          manifest.push(`file:${relativePath}:${digest}`);
        } else if (entry.isSymbolicLink()) {
          manifest.push(`link:${relativePath}:${await readlink(fullPath)}`);
        } else {
          throw new Error(`Unsupported skill payload entry: ${fullPath}`);
        }
      }
    }
    await walk(root, "");
    return manifest;
  } catch {
    return null;
  }
}

async function isInstalledSkill(path: string, packageRoot: string): Promise<boolean> {
  const owned = await isCurrentSkillLink(path, packageRoot) || await isCurrentOwnedCopy(path, packageRoot);
  if (!owned) return false;
  const [sourceManifest, installedManifest] = await Promise.all([
    skillPayloadManifest(join(packageRoot, "skills", basename(path))),
    skillPayloadManifest(path),
  ]);
  return sourceManifest !== null
    && installedManifest !== null
    && sourceManifest.length === installedManifest.length
    && sourceManifest.every((entry, index) => entry === installedManifest[index]);
}

async function installSkill(
  source: string,
  target: string,
  packageRoot: string,
  options: { force: boolean; link: boolean },
  mutations: InstallMutation[],
): Promise<"installed" | "skipped"> {
  if (await pathExists(target) || await isSymlink(target)) {
    if (await isOwnedSkillLink(target)) {
      const current = await resolved(target).catch(() => "");
      const desired = await resolved(source);
      if (options.link && current === desired && !options.force) return "skipped";
    } else if (!(await isOwnedCopy(target))) {
      throw new Error(`Install target already exists and is not owned by icstack: ${target}`);
    }
  }
  await mkdir(dirname(target), { recursive: true });
  await prepareTargetMutation(target, mutations);
  if (options.link) {
    await symlink(source, target, "dir");
  } else {
    await cp(source, target, { recursive: true, force: false, errorOnExist: true });
    const marker: InstallMarker = {
      owner: "icstack",
      package_root: resolve(packageRoot),
      installed_at: new Date().toISOString(),
    };
    await writeFile(join(target, ".icstack-install.json"), `${JSON.stringify(marker, null, 2)}\n`, { mode: 0o600 });
  }
  return "installed";
}

async function installCli(packageRoot: string, userHome: string, mutations: InstallMutation[]): Promise<void> {
  const source = join(packageRoot, "bin", "icstack");
  const target = join(userHome, ".local", "bin", "icstack");
  await mkdir(dirname(target), { recursive: true });
  if (await pathExists(target) || await isSymlink(target)) {
    if (await isCurrentCliLink(target, packageRoot)) return;
    if (!(await isOwnedCliLink(target))) throw new Error(`CLI target already exists and is not owned by icstack: ${target}`);
  }
  await prepareTargetMutation(target, mutations);
  await symlink(source, target, "file");
}

export async function install(
  packageRoot: string,
  selection: HostSelection,
  options: { home?: string; force?: boolean; link?: boolean; linkCli?: boolean } = {},
): Promise<InstallResult[]> {
  const userHome = normalizedHome(options.home);
  const shouldLinkCli = options.linkCli ?? process.platform !== "win32";
  const names = await listSkillNames(packageRoot);
  if (names.length === 0) throw new Error("No skills were found in the package.");
  const hosts = selectedHosts(selection);
  for (const host of hosts) await assertDirectoryChain(hostRoot(host, userHome));
  for (const host of hosts) {
    await assertDirectoryChain(dirname(routingPath(host, userHome)));
    await assertRoutingTargetAvailable(routingPath(host, userHome));
  }
  if (shouldLinkCli) await assertDirectoryChain(join(userHome, ".local", "bin"));
  for (const host of hosts) {
    const root = hostRoot(host, userHome);
    for (const name of names) await assertSkillTargetAvailable(join(root, name), packageRoot);
  }
  if (shouldLinkCli) {
    await assertCliTargetAvailable(join(userHome, ".local", "bin", "icstack"), packageRoot);
  }
  const results: InstallResult[] = [];
  const mutations: InstallMutation[] = [];
  try {
    for (const host of hosts) {
      const root = hostRoot(host, userHome);
      await mkdir(root, { recursive: true });
      const installed: string[] = [];
      const skipped: string[] = [];
      for (const name of names) {
        const action = await installSkill(join(packageRoot, "skills", name), join(root, name), packageRoot, {
          force: options.force ?? false,
          link: options.link ?? false,
        }, mutations);
        (action === "installed" ? installed : skipped).push(name);
      }
      await installRouting(host, userHome, mutations);
      results.push({ host, target: root, installed, skipped });
    }
    if (shouldLinkCli) await installCli(packageRoot, userHome, mutations);
  } catch (error) {
    const rollbackFailures = await rollbackInstall(mutations);
    if (rollbackFailures.length > 0) {
      throw new Error(`${error instanceof Error ? error.message : String(error)}; rollback failed for ${rollbackFailures.join("; ")}`);
    }
    throw error;
  }
  await discardBackups(mutations);
  return results;
}

export async function uninstall(
  packageRoot: string,
  selection: HostSelection,
  options: { home?: string; unlinkCli?: boolean } = {},
): Promise<InstallResult[]> {
  const userHome = normalizedHome(options.home);
  const names = await listSkillNames(packageRoot);
  const results: InstallResult[] = [];
  for (const host of selectedHosts(selection)) {
    const root = hostRoot(host, userHome);
    const installed: string[] = [];
    const skipped: string[] = [];
    for (const name of names) {
      const target = join(root, name);
      if (await isCurrentSkillLink(target, packageRoot) || await isCurrentOwnedCopy(target, packageRoot)) {
        await rm(target, { recursive: true });
        installed.push(name);
      } else {
        skipped.push(name);
      }
    }
    if (installed.length > 0) await removeRouting(host, userHome);
    results.push({ host, target: root, installed, skipped });
  }
  let ownedHostSkillRemains = false;
  for (const host of HOSTS) {
    const root = hostRoot(host, userHome);
    for (const name of names) {
      const target = join(root, name);
      if (await isCurrentSkillLink(target, packageRoot) || await isCurrentOwnedCopy(target, packageRoot)) {
        ownedHostSkillRemains = true;
        break;
      }
    }
    if (ownedHostSkillRemains) break;
  }
  if (process.platform !== "win32" && options.unlinkCli !== false && !ownedHostSkillRemains) {
    const target = join(userHome, ".local", "bin", "icstack");
    if (await isCurrentCliLink(target, packageRoot)) await rm(target);
  }
  return results;
}

async function bunVersion(): Promise<string | null> {
  try {
    const processResult = Bun.spawnSync(["bun", "--version"], { stdout: "pipe", stderr: "pipe" });
    return processResult.exitCode === 0 ? processResult.stdout.toString().trim() : null;
  } catch {
    return null;
  }
}

export function isSupportedBunVersion(version: string | null): boolean {
  if (!version) return false;
  const match = /^(\d+)\.(\d+)\.(\d+)/.exec(version.trim());
  if (!match) return false;
  const actual = match.slice(1).map(Number);
  const minimum = MINIMUM_BUN_VERSION.split(".").map(Number);
  for (let index = 0; index < minimum.length; index += 1) {
    const actualPart = actual[index] ?? 0;
    const minimumPart = minimum[index] ?? 0;
    if (actualPart > minimumPart) return true;
    if (actualPart < minimumPart) return false;
  }
  return true;
}

export async function doctor(
  packageRoot: string,
  userHome = homedir(),
  selection: HostSelection = "all",
): Promise<DoctorResult> {
  userHome = normalizedHome(userHome);
  const names = await listSkillNames(packageRoot);
  const problems: string[] = [];
  const bun = await bunVersion();
  if (!bun) {
    problems.push(`Bun is unavailable; install Bun ${MINIMUM_BUN_VERSION} or newer.`);
  } else if (!isSupportedBunVersion(bun)) {
    problems.push(`Bun ${bun} is unsupported; install Bun ${MINIMUM_BUN_VERSION} or newer.`);
  }
  const hosts: DoctorResult["hosts"] = [];
  for (const host of selectedHosts(selection)) {
    const target = hostRoot(host, userHome);
    let installed = 0;
    for (const name of names) {
      const skillTarget = join(target, name);
      if (await isInstalledSkill(skillTarget, packageRoot)) installed += 1;
    }
    hosts.push({ host, installed, missing: names.length - installed, target });
    if (installed !== names.length) {
      problems.push(`${host} has ${names.length - installed} missing, foreign, or modified icstack skill(s) at ${target}.`);
    }
    if (!(await hasRouting(host, userHome))) {
      problems.push(`${host} is missing the managed Inner Company routing block at ${routingPath(host, userHome)}.`);
    }
  }
  if (process.platform !== "win32") {
    const cli = join(userHome, ".local", "bin", "icstack");
    if (!(await isCurrentCliLink(cli, packageRoot))) problems.push(`CLI is not linked to this package at ${cli}.`);
  }
  return {
    ok: problems.length === 0,
    package_root: packageRoot,
    bun,
    skill_count: names.length,
    hosts,
    problems,
  };
}

export async function describeLink(path: string): Promise<string | null> {
  try {
    return (await lstat(path)).isSymbolicLink() ? await readlink(path) : null;
  } catch {
    return null;
  }
}
