import { afterEach, describe, expect, test } from "bun:test";
import { mkdir, mkdtemp, readFile, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { appendJsonLine, rewriteJsonLines } from "../src/io.ts";

const temporaryDirectories: string[] = [];

async function temporaryDirectory(): Promise<string> {
  const root = await mkdtemp(join(tmpdir(), "icstack-io-"));
  temporaryDirectories.push(root);
  return root;
}

afterEach(async () => {
  await Promise.all(temporaryDirectories.splice(0).map((path) => rm(path, { recursive: true, force: true })));
});

describe("JSONL mutation safety", () => {
  test("append rejects a symlink without modifying its target", async () => {
    const root = await temporaryDirectory();
    const target = join(root, "target.jsonl");
    const ledger = join(root, "ledger.jsonl");
    await writeFile(target, "sentinel\n");
    await symlink(target, ledger);

    await expect(appendJsonLine(ledger, { unsafe: true })).rejects.toThrow("regular file");
    expect(await readFile(target, "utf8")).toBe("sentinel\n");
  });

  test("append rejects a non-regular path", async () => {
    const root = await temporaryDirectory();
    const ledger = join(root, "ledger.jsonl");
    await mkdir(ledger);
    await expect(appendJsonLine(ledger, { unsafe: true })).rejects.toThrow("regular file");
  });

  test("rewrite rejects a symlink without replacing it or modifying its target", async () => {
    const root = await temporaryDirectory();
    const target = join(root, "target.jsonl");
    const ledger = join(root, "ledger.jsonl");
    await writeFile(target, "sentinel\n");
    await symlink(target, ledger);

    await expect(rewriteJsonLines(ledger, [{ unsafe: true }])).rejects.toThrow("regular file");
    expect(await readFile(target, "utf8")).toBe("sentinel\n");
  });

  test("rewrite rejects a non-regular path", async () => {
    const root = await temporaryDirectory();
    const ledger = join(root, "ledger.jsonl");
    await mkdir(ledger);
    await expect(rewriteJsonLines(ledger, [{ unsafe: true }])).rejects.toThrow("regular file");
  });
});
