import { afterEach, describe, expect, test } from "bun:test";
import { lstat, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const temporaryDirectories: string[] = [];
const cli = resolve(import.meta.dir, "..", "src", "cli.ts");

async function temporaryProject(): Promise<string> {
  const root = await mkdtemp(join(tmpdir(), "icstack-cli-"));
  temporaryDirectories.push(root);
  return root;
}

async function run(
  args: string[],
  cwd: string,
  environment: Record<string, string | undefined> = {},
): Promise<{ code: number; stdout: string; stderr: string }> {
  const processResult = Bun.spawn(["bun", cli, ...args], {
    cwd,
    env: { ...process.env, ...environment },
    stdout: "pipe",
    stderr: "pipe",
  });
  const [code, stdout, stderr] = await Promise.all([
    processResult.exited,
    new Response(processResult.stdout).text(),
    new Response(processResult.stderr).text(),
  ]);
  return { code, stdout, stderr };
}

afterEach(async () => {
  await Promise.all(temporaryDirectories.splice(0).map((path) => rm(path, { recursive: true, force: true })));
});

describe("icstack CLI", () => {
  test("initializes a project and reports the next skill", async () => {
    const cwd = await temporaryProject();
    expect((await run(["init", "RouteLab"], cwd)).code).toBe(0);
    const next = await run(["next"], cwd);
    expect(next.code).toBe(0);
    expect(next.stdout).toContain("$unleash");
  });

  test("resolves the local unleash front door", async () => {
    const cwd = await temporaryProject();
    expect((await run(["init", "RouteLab"], cwd)).code).toBe(0);
    const result = await run(["unleash", "--json"], cwd);
    expect(result.code).toBe(0);
    const payload = JSON.parse(result.stdout) as { orchestrator: string; codex_invocation: string; skill_path: string; recommended_skill_path: string };
    expect(payload.orchestrator).toBe("unleash");
    expect(payload.codex_invocation).toBe("$unleash");
    expect(payload.skill_path.endsWith("skills/unleash/SKILL.md")).toBe(true);
    expect(payload.recommended_skill_path.endsWith("skills/unleash/SKILL.md")).toBe(true);
  });

  test("resolves a routed specialist to an executable local contract", async () => {
    const cwd = await temporaryProject();
    const result = await run(["skill", "$unleash-stars", "--json"], cwd);
    expect(result.code).toBe(0);
    const payload = JSON.parse(result.stdout) as {
      skill: string;
      skill_path: string;
      codex_invocation: string;
      claude_invocation: string;
      decision_responsibility: string;
      handoff_targets: string[];
    };
    expect(payload.skill).toBe("unleash-stars");
    expect(payload.skill_path.endsWith("skills/unleash-stars/SKILL.md")).toBe(true);
    expect(payload.codex_invocation).toBe("$unleash-stars");
    expect(payload.claude_invocation).toBe("/unleash-stars");
    expect(payload.decision_responsibility).toContain("usable and unusual");
    expect(payload.handoff_targets).toContain("unleash-star-opportunities");
  });

  test("rejects an unknown specialist instead of inventing a route", async () => {
    const cwd = await temporaryProject();
    const result = await run(["skill", "unleash-magic", "--json"], cwd);
    expect(result.code).toBe(1);
    expect(result.stderr).toContain("Unknown specialist");
  });

  test("rejects unknown options", async () => {
    const cwd = await temporaryProject();
    const result = await run(["init", "RouteLab", "--mystery"], cwd);
    expect(result.code).toBe(1);
    expect(result.stderr).toContain("Unknown option");
    const global = await run(["--definitely-unknown"], cwd);
    expect(global.code).toBe(1);
    expect(global.stderr).toContain("Unknown option");
    const help = await run(["help", "--definitely-unknown"], cwd);
    expect(help.code).toBe(1);
    expect(help.stderr).toContain("Unknown option");
  });

  test("prints a machine-readable version", async () => {
    const cwd = await temporaryProject();
    const result = await run(["--version"], cwd);
    expect(result.code).toBe(0);
    expect(result.stdout.trim()).toMatch(/^\d+\.\d+\.\d+$/);
  });

  test("documents the complete public command surface in canonical help", async () => {
    const cwd = await temporaryProject();
    const result = await run(["help"], cwd);
    expect(result.code).toBe(0);
    for (const contract of [
      "icstack version | --version",
      "icstack [--cwd <path>] <command>",
      "icstack next [--json]",
      "icstack skill <name> [--json]",
      "[--captured-at ISO-date-time]",
      "<untested|testing|validated|invalidated>",
      "[--assumptions id,id]",
      "icstack artifact list [--json]",
      "icstack require-project",
    ]) expect(result.stdout).toContain(contract);
  });

  test("checks handoffs against the specialist registry by default", async () => {
    const cwd = await temporaryProject();
    expect((await run(["init", "RouteLab"], cwd)).code).toBe(0);
    const created = await run(["artifact", "create", "venture-decision", "--json"], cwd);
    expect(created.code).toBe(0);
    const artifact = (JSON.parse(created.stdout) as { artifact: string }).artifact;
    const accepted = await run([
      "handoff", "check",
      "--from", "$unleash-decision",
      "--to", "$unleash-scale",
      "--artifact", artifact,
    ], cwd);
    expect(accepted.code).toBe(0);
    expect((JSON.parse(accepted.stdout) as { accepted: boolean }).accepted).toBe(true);
  });

  test("rejects unauthorized specialist handoff edges", async () => {
    const cwd = await temporaryProject();
    expect((await run(["init", "RouteLab"], cwd)).code).toBe(0);
    const result = await run([
      "handoff", "check",
      "--from", "unleash-stars",
      "--to", "unleash-launch",
      "--artifact", ".icstack/artifacts/none.md",
    ], cwd);
    expect(result.code).toBe(1);
    expect(result.stderr).toContain("not authorized");
  });

  test("rejects missing destructive option values without changing the install", async () => {
    const cwd = await temporaryProject();
    const home = await temporaryProject();
    expect((await run(["install", "--host", "codex", "--home", home], cwd)).code).toBe(0);
    const skill = join(home, ".agents", "skills", "unleash", "SKILL.md");
    expect((await lstat(skill)).isFile()).toBe(true);
    const missingHost = await run(["uninstall", "--host", "--home", home], cwd);
    expect(missingHost.code).toBe(1);
    expect(missingHost.stderr).toContain("--host requires a value");
    expect((await lstat(skill)).isFile()).toBe(true);
    const missingHome = await run(["uninstall", "--host", "codex", "--home"], cwd);
    expect(missingHome.code).toBe(1);
    expect(missingHome.stderr).toContain("--home requires a value");
    expect((await lstat(skill)).isFile()).toBe(true);

    const emptyHome = await run(
      ["uninstall", "--host", "codex", "--home="],
      cwd,
      { HOME: home },
    );
    expect(emptyHome.code).toBe(1);
    expect(emptyHome.stderr).toContain("--home must not be empty");
    expect((await lstat(skill)).isFile()).toBe(true);
  });

  test("rejects explicitly empty required values before writing state", async () => {
    const cwd = await temporaryProject();
    expect((await run(["init", "RouteLab"], cwd)).code).toBe(0);
    const result = await run([
      "evidence", "add",
      "--kind", "observation",
      "--claim=",
      "--source", "interview-1",
    ], cwd);
    expect(result.code).toBe(1);
    expect(result.stderr).toContain("--claim must not be empty");
    const status = await run(["status", "--json"], cwd);
    expect((JSON.parse(status.stdout) as { counts: { evidence: number } }).counts.evidence).toBe(0);
  });

  test("rejects an explicitly empty global working directory", async () => {
    const cwd = await temporaryProject();
    const result = await run(["help", "--cwd="], cwd);
    expect(result.code).toBe(1);
    expect(result.stderr).toContain("--cwd must not be empty");
  });

  test("rejects destructive positional aliases without changing host scope", async () => {
    const cwd = await temporaryProject();
    const home = await temporaryProject();
    expect((await run(["install", "--host", "all", "--home", home], cwd)).code).toBe(0);
    const codexSkill = join(home, ".agents", "skills", "unleash", "SKILL.md");
    const claudeSkill = join(home, ".claude", "skills", "unleash", "SKILL.md");
    const result = await run(["uninstall", "codex", "--home", home], cwd);
    expect(result.code).toBe(1);
    expect(result.stderr).toContain("Unexpected positional");
    expect((await lstat(codexSkill)).isFile()).toBe(true);
    expect((await lstat(claudeSkill)).isFile()).toBe(true);
  });

  test("doctor exits nonzero when the selected host is unhealthy", async () => {
    const cwd = await temporaryProject();
    const home = await temporaryProject();
    const unhealthy = await run(["doctor", "--host", "codex", "--home", home], cwd);
    expect(unhealthy.code).toBe(2);
    expect((JSON.parse(unhealthy.stdout) as { ok: boolean }).ok).toBe(false);
    expect((await run(["install", "--host", "codex", "--home", home], cwd)).code).toBe(0);
    const healthy = await run(["doctor", "--host", "codex", "--home", home], cwd);
    expect(healthy.code).toBe(0);
    expect((JSON.parse(healthy.stdout) as { ok: boolean }).ok).toBe(true);
  });
});
