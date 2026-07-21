import { afterEach, describe, expect, test } from "bun:test";
import { chmod, cp, lstat, mkdtemp, mkdir, readFile, readdir, readlink, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { doctor, install, isSupportedBunVersion, listSkillNames, MINIMUM_BUN_VERSION, routingBlock, uninstall } from "../src/installer.ts";

const temporaryDirectories: string[] = [];
const packageRoot = resolve(import.meta.dir, "..");

async function temporaryHome(): Promise<string> {
  const root = await mkdtemp(join(tmpdir(), "icstack-home-"));
  temporaryDirectories.push(root);
  return root;
}

async function temporaryPackageClone(): Promise<string> {
  const root = await mkdtemp(join(tmpdir(), "icstack-package-"));
  temporaryDirectories.push(root);
  await cp(join(packageRoot, "skills"), join(root, "skills"), { recursive: true });
  await cp(join(packageRoot, "bin"), join(root, "bin"), { recursive: true });
  await writeFile(join(root, "package.json"), `${JSON.stringify({ name: "icstack", version: "0.1.1" })}\n`);
  return root;
}

afterEach(async () => {
  await Promise.all(temporaryDirectories.splice(0).map((path) => rm(path, { recursive: true, force: true })));
});

describe("multi-host installer", () => {
  test("copies standalone skills to the current Codex discovery root", async () => {
    const home = await temporaryHome();
    const names = await listSkillNames(packageRoot);
    const result = await install(packageRoot, "codex", { home, linkCli: false });
    expect(result[0]?.installed.length).toBe(names.length);
    const installed = join(home, ".agents", "skills", "unleash");
    expect((await lstat(installed)).isDirectory()).toBe(true);
    const marker = JSON.parse(await readFile(join(installed, ".icstack-install.json"), "utf8")) as { owner: string };
    expect(marker.owner).toBe("icstack");
    expect(await readFile(join(home, ".codex", "AGENTS.md"), "utf8")).toContain(routingBlock("codex"));
    expect(routingBlock("codex")).toContain("loop inline and quiet");
    expect(routingBlock("codex")).toContain("Load `$unleash-stars` only when research");
    await uninstall(packageRoot, "codex", { home, unlinkCli: false });
    await expect(lstat(installed)).rejects.toThrow();
    expect(await readFile(join(home, ".codex", "AGENTS.md"), "utf8")).not.toContain("icstack-routing:start");
  });

  test("preserves host instructions while installing and removing managed routing", async () => {
    const home = await temporaryHome();
    const codexInstructions = join(home, ".codex", "AGENTS.md");
    const claudeInstructions = join(home, ".claude", "CLAUDE.md");
    await mkdir(join(home, ".codex"), { recursive: true });
    await mkdir(join(home, ".claude"), { recursive: true });
    await writeFile(codexInstructions, "# Personal Codex rules\n\nKeep this.\n");
    await writeFile(claudeInstructions, "# Personal Claude rules\n\nKeep this too.\n");

    await install(packageRoot, "all", { home, linkCli: false });
    expect(await readFile(codexInstructions, "utf8")).toContain("# Personal Codex rules");
    expect(await readFile(codexInstructions, "utf8")).toContain(routingBlock("codex"));
    expect(await readFile(claudeInstructions, "utf8")).toContain("# Personal Claude rules");
    expect(await readFile(claudeInstructions, "utf8")).toContain(routingBlock("claude"));

    await uninstall(packageRoot, "all", { home, unlinkCli: false });
    expect(await readFile(codexInstructions, "utf8")).toBe("# Personal Codex rules\n\nKeep this.\n");
    expect(await readFile(claudeInstructions, "utf8")).toBe("# Personal Claude rules\n\nKeep this too.\n");
  });

  test("doctor rejects a missing routing block", async () => {
    const home = await temporaryHome();
    await install(packageRoot, "codex", { home, linkCli: false });
    await writeFile(join(home, ".codex", "AGENTS.md"), "# routing removed\n");
    const result = await doctor(packageRoot, home, "codex");
    expect(result.ok).toBe(false);
    expect(result.problems.some((problem) => problem.includes("routing block"))).toBe(true);
  });

  test("supports whole-skill development links for Claude", async () => {
    const home = await temporaryHome();
    await install(packageRoot, "claude", { home, link: true, linkCli: false });
    expect((await lstat(join(home, ".claude", "skills", "unleash"))).isSymbolicLink()).toBe(true);
  });

  test("refuses to replace a foreign real directory", async () => {
    const home = await temporaryHome();
    await mkdir(join(home, ".agents", "skills", "unleash"), { recursive: true });
    await expect(install(packageRoot, "codex", { home, force: true, linkCli: false })).rejects.toThrow("not owned");
  });

  test("preflights every skill before mutating an installation", async () => {
    const home = await temporaryHome();
    await mkdir(join(home, ".agents", "skills", "unleash-scale"), { recursive: true });
    await expect(install(packageRoot, "codex", { home, linkCli: false })).rejects.toThrow("not owned");
    await expect(lstat(join(home, ".agents", "skills", "unleash"))).rejects.toThrow();
  });

  test("preflights every host parent before mutating an installation", async () => {
    const home = await temporaryHome();
    await writeFile(join(home, ".claude"), "not a directory\n");
    await expect(install(packageRoot, "all", { home, linkCli: false })).rejects.toThrow("not a directory");
    await expect(lstat(join(home, ".agents", "skills", "unleash"))).rejects.toThrow();
  });

  test("rejects a CLI link to the wrong in-package file", async () => {
    const home = await temporaryHome();
    const cli = join(home, ".local", "bin", "icstack");
    await mkdir(join(home, ".local", "bin"), { recursive: true });
    await symlink(join(packageRoot, "README.md"), cli);
    await expect(install(packageRoot, "codex", { home })).rejects.toThrow("not owned");
    expect(await readlink(cli)).toBe(join(packageRoot, "README.md"));
    await expect(lstat(join(home, ".agents", "skills", "unleash"))).rejects.toThrow();
    expect((await doctor(packageRoot, home, "codex")).ok).toBe(false);
  });

  test("force still refuses an unowned symlink", async () => {
    const home = await temporaryHome();
    const foreign = join(home, "foreign-skill");
    await mkdir(foreign);
    await mkdir(join(home, ".agents", "skills"), { recursive: true });
    await symlink(foreign, join(home, ".agents", "skills", "unleash"));
    await expect(install(packageRoot, "codex", { home, force: true, linkCli: false })).rejects.toThrow("not owned");
    expect(await readlink(join(home, ".agents", "skills", "unleash"))).toBe(foreign);
  });

  test("doctor requires a complete two-host installation", async () => {
    const home = await temporaryHome();
    const before = await doctor(packageRoot, home);
    expect(before.ok).toBe(false);
    expect(before.problems.some((problem) => problem.includes("codex has"))).toBe(true);
    await install(packageRoot, "all", { home });
    const after = await doctor(packageRoot, home);
    expect(after.ok).toBe(true);
    expect(after.hosts.every((host) => host.missing === 0)).toBe(true);
  });

  test("doctor can validate one intentionally selected host", async () => {
    const home = await temporaryHome();
    await install(packageRoot, "codex", { home });
    const result = await doctor(packageRoot, home, "codex");
    expect(result.ok).toBe(true);
    expect(result.hosts.map((host) => host.host)).toEqual(["codex"]);
  });

  test("doctor rejects an owned skill missing its contract", async () => {
    const home = await temporaryHome();
    await install(packageRoot, "all", { home });
    await rm(join(home, ".agents", "skills", "unleash", "SKILL.md"));
    const result = await doctor(packageRoot, home);
    expect(result.ok).toBe(false);
    expect(result.hosts.find((host) => host.host === "codex")?.missing).toBe(1);
  });

  test("doctor detects missing, changed, and extra skill payload files", async () => {
    const home = await temporaryHome();
    await install(packageRoot, "codex", { home });
    const skill = join(home, ".agents", "skills", "unleash-market");
    const playbook = join(skill, "references", "playbook.md");
    const original = await readFile(playbook);

    await rm(playbook);
    expect((await doctor(packageRoot, home, "codex")).ok).toBe(false);

    await writeFile(playbook, original);
    await writeFile(playbook, Buffer.concat([original, Buffer.from("\ncorrupted\n")]));
    expect((await doctor(packageRoot, home, "codex")).ok).toBe(false);

    await writeFile(playbook, original);
    const extra = join(skill, "references", "unexpected.md");
    await writeFile(extra, "not part of the package\n");
    expect((await doctor(packageRoot, home, "codex")).ok).toBe(false);

    await rm(extra);
    expect((await doctor(packageRoot, home, "codex")).ok).toBe(true);
  });

  test("backup cleanup failure cannot roll back a committed installation", async () => {
    const home = await temporaryHome();
    await install(packageRoot, "codex", { home });
    const skillsRoot = join(home, ".agents", "skills");
    const protectedDirectory = join(skillsRoot, "unleash-advantage", "references", "cleanup-blocked");
    await mkdir(protectedDirectory);
    await writeFile(join(protectedDirectory, "prior-install.txt"), "keep recoverable\n");
    await chmod(protectedDirectory, 0);

    let staleBackup: string | undefined;
    try {
      const result = await install(packageRoot, "codex", { home });
      expect(result[0]?.installed.length).toBe((await listSkillNames(packageRoot)).length);
      expect((await lstat(join(skillsRoot, "unleash", "SKILL.md"))).isFile()).toBe(true);
      expect((await lstat(join(skillsRoot, "unleash-advantage", "SKILL.md"))).isFile()).toBe(true);
      const entries = await readdir(skillsRoot);
      expect(entries.some((name) => name.startsWith(".unleash.icstack-backup-"))).toBe(false);
      staleBackup = entries.find((name) => name.startsWith(".unleash-advantage.icstack-backup-"));
      expect(staleBackup).toBeDefined();
      expect((await doctor(packageRoot, home, "codex")).ok).toBe(true);
    } finally {
      if (staleBackup) {
        const backup = join(skillsRoot, staleBackup);
        await chmod(join(backup, "references", "cleanup-blocked"), 0o700).catch(() => undefined);
        await rm(backup, { recursive: true, force: true });
      } else {
        await chmod(protectedDirectory, 0o700).catch(() => undefined);
      }
    }
  });

  test("rejects an empty direct home instead of resolving it as the working directory", async () => {
    await expect(install(packageRoot, "codex", { home: "", linkCli: false })).rejects.toThrow("must not be empty");
    await expect(uninstall(packageRoot, "codex", { home: "", unlinkCli: false })).rejects.toThrow("must not be empty");
    await expect(doctor(packageRoot, "", "codex")).rejects.toThrow("must not be empty");
  });

  test("upgrades an owned installation from a different package directory", async () => {
    const home = await temporaryHome();
    await install(packageRoot, "all", { home });
    const nextPackageRoot = await temporaryPackageClone();
    const result = await install(nextPackageRoot, "all", { home });
    const names = await listSkillNames(nextPackageRoot);
    expect(result.every((host) => host.installed.length === names.length)).toBe(true);
    const marker = JSON.parse(await readFile(join(home, ".agents", "skills", "unleash", ".icstack-install.json"), "utf8")) as { package_root: string };
    expect(marker.package_root).toBe(nextPackageRoot);
    expect(await readlink(join(home, ".local", "bin", "icstack"))).toBe(join(nextPackageRoot, "bin", "icstack"));
    expect((await doctor(nextPackageRoot, home)).ok).toBe(true);
  });

  test("keeps the shared CLI while another host installation remains", async () => {
    const home = await temporaryHome();
    await install(packageRoot, "all", { home });
    const cli = join(home, ".local", "bin", "icstack");
    await uninstall(packageRoot, "codex", { home });
    expect((await lstat(cli)).isSymbolicLink()).toBe(true);
    expect((await doctor(packageRoot, home)).hosts.find((host) => host.host === "claude")?.missing).toBe(0);
    await uninstall(packageRoot, "claude", { home });
    await expect(lstat(cli)).rejects.toThrow();
  });

  test("uninstall removes only entries owned by the current checkout", async () => {
    const home = await temporaryHome();
    await install(packageRoot, "all", { home });
    const otherPackageRoot = await temporaryPackageClone();
    const result = await uninstall(otherPackageRoot, "all", { home });
    expect(result.every((host) => host.installed.length === 0)).toBe(true);
    expect((await lstat(join(home, ".agents", "skills", "unleash", "SKILL.md"))).isFile()).toBe(true);
    expect(await readlink(join(home, ".local", "bin", "icstack"))).toBe(join(packageRoot, "bin", "icstack"));
  });

  test("compares Bun versions against the executable lockfile floor", () => {
    expect(MINIMUM_BUN_VERSION).toBe("1.2.0");
    expect(isSupportedBunVersion("1.2.0")).toBe(true);
    expect(isSupportedBunVersion("1.2.0-canary.1")).toBe(true);
    expect(isSupportedBunVersion("1.10.0")).toBe(true);
    expect(isSupportedBunVersion("2.0.0")).toBe(true);
    expect(isSupportedBunVersion("1.1.39")).toBe(false);
    expect(isSupportedBunVersion("1.1.999")).toBe(false);
    expect(isSupportedBunVersion("1.2")).toBe(false);
    expect(isSupportedBunVersion("not-a-version")).toBe(false);
    expect(isSupportedBunVersion(null)).toBe(false);
  });
});
