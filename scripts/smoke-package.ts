#!/usr/bin/env bun

import { mkdtemp, mkdir, readdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

interface CommandResult {
  stdout: string;
  stderr: string;
}

function run(command: string[], cwd: string): CommandResult {
  const result = Bun.spawnSync(command, { cwd, stdout: "pipe", stderr: "pipe" });
  const stdout = result.stdout.toString();
  const stderr = result.stderr.toString();
  if (result.exitCode !== 0) {
    throw new Error(`${command.join(" ")} failed with ${result.exitCode}\n${stdout}${stderr}`);
  }
  return { stdout, stderr };
}

const packageRoot = resolve(import.meta.dir, "..");
const scratch = await mkdtemp(join(tmpdir(), "icstack-package-smoke-"));

try {
  run(["bun", "pm", "pack", "--destination", scratch], packageRoot);
  const archive = (await readdir(scratch)).find((name) => name.endsWith(".tgz"));
  if (!archive) throw new Error("Package smoke test did not produce a tarball.");

  const consumer = join(scratch, "consumer");
  const isolatedHome = join(scratch, "home");
  const venture = join(scratch, "venture");
  await Promise.all([mkdir(consumer), mkdir(isolatedHome), mkdir(venture)]);
  await writeFile(join(consumer, "package.json"), '{"name":"icstack-smoke-consumer","private":true}\n');
  run(["bun", "add", join(scratch, archive)], consumer);

  const executable = join(consumer, "node_modules", ".bin", process.platform === "win32" ? "icstack.cmd" : "icstack");
  const version = run([executable, "--version"], consumer).stdout.trim();
  if (version !== "0.1.0") throw new Error(`Unexpected packaged CLI version: ${version}`);

  const skills = run([executable, "skills", "--json"], consumer).stdout;
  const skillCount = (JSON.parse(skills) as string[]).length;
  if (skillCount !== 33) throw new Error(`Expected 33 packaged skills, found ${skillCount}.`);

  const stars = JSON.parse(run([executable, "skill", "$unleash-stars", "--json"], consumer).stdout) as {
    skill?: string;
    skill_path?: string;
  };
  if (stars.skill !== "unleash-stars" || !stars.skill_path?.endsWith("skills/unleash-stars/SKILL.md")) {
    throw new Error("Packaged specialist resolver did not return the STARS contract.");
  }

  run([executable, "install", "--host", "all", "--home", isolatedHome], consumer);
  const doctor = JSON.parse(run([executable, "doctor", "--host", "all", "--home", isolatedHome], consumer).stdout) as { ok?: boolean };
  if (doctor.ok !== true) throw new Error("Packaged install did not pass doctor.");

  run([executable, "--cwd", venture, "init", "Package smoke venture"], consumer);
  const validation = JSON.parse(run([executable, "--cwd", venture, "validate"], consumer).stdout) as { valid?: boolean };
  if (validation.valid !== true) throw new Error("Fresh packaged venture did not validate.");

  console.log(`Package smoke passed: ${archive}, ${skillCount} skills, specialist resolution, install, doctor, init, validate.`);
} finally {
  await rm(scratch, { recursive: true, force: true });
}
