#!/usr/bin/env bun

import { join, resolve } from "node:path";
import { readFile } from "node:fs/promises";
import { findPackageRoot, findProjectRoot, requireProjectRoot } from "./io.ts";
import { doctor, HOSTS, install, listSkillNames, type HostSelection, uninstall } from "./installer.ts";
import {
  addAssumption,
  addDecision,
  addEvidence,
  addExperiment,
  artifactBasename,
  createArtifact,
  getStatus,
  initializeProject,
  listArtifacts,
  readContext,
  recordHandoff,
  setStage,
  updateAssumption,
  updateExperiment,
  updateProject,
  validateProject,
} from "./store.ts";
import {
  DECISION_OUTCOMES,
  EVIDENCE_KINDS,
  isOneOf,
  STAGES,
  type AssumptionRecord,
  type AssumptionRisk,
  type EvidenceStrength,
  type ExperimentRecord,
} from "./types.ts";
import packageMetadata from "../package.json";

interface ParsedArguments {
  positionals: string[];
  flags: Map<string, string | boolean>;
}

interface SpecialistContract {
  skill: string;
  title: string;
  stage: string;
  decision_responsibility: string;
  artifact_template: string;
  required_headings: string[];
  handoff_targets: string[];
}

async function specialistContracts(packageRoot: string): Promise<SpecialistContract[]> {
  const raw = await readFile(resolve(packageRoot, "references", "specialists.json"), "utf8");
  return (JSON.parse(raw) as { specialists: SpecialistContract[] }).specialists;
}

function skillName(valueToNormalize: string): string {
  return valueToNormalize
    .trim()
    .replace(/^[\/$]/, "")
    .replace(/^icstack:/, "");
}

function parseArguments(argv: string[]): ParsedArguments {
  const positionals: string[] = [];
  const flags = new Map<string, string | boolean>();
  for (let index = 0; index < argv.length; index += 1) {
    const token = argv[index];
    if (!token) continue;
    if (!token.startsWith("--")) {
      positionals.push(token);
      continue;
    }
    const equals = token.indexOf("=");
    if (equals > 2) {
      flags.set(token.slice(2, equals), token.slice(equals + 1));
      continue;
    }
    const name = token.slice(2);
    const next = argv[index + 1];
    if (next && !next.startsWith("--")) {
      flags.set(name, next);
      index += 1;
    } else {
      flags.set(name, true);
    }
  }
  return { positionals, flags };
}

function value(args: ParsedArguments, name: string, required = false): string | undefined {
  const raw = args.flags.get(name);
  if (typeof raw === "boolean") {
    throw new Error(`--${name} requires a value.`);
  }
  if (raw === undefined && required) throw new Error(`Missing required option: --${name}`);
  if (required && raw !== undefined && raw.trim().length === 0) {
    throw new Error(`--${name} must not be empty.`);
  }
  return raw;
}

function nonEmptyOptionalValue(args: ParsedArguments, name: string): string | undefined {
  const raw = value(args, name);
  if (raw !== undefined && raw.trim().length === 0) throw new Error(`--${name} must not be empty.`);
  return raw;
}

function booleanFlag(args: ParsedArguments, name: string): boolean {
  return args.flags.get(name) === true || args.flags.get(name) === "true";
}

function assertAllowedFlags(args: ParsedArguments, allowed: string[]): void {
  const accepted = new Set(["cwd", "json", ...allowed]);
  const unknown = [...args.flags.keys()].filter((name) => !accepted.has(name));
  if (unknown.length > 0) throw new Error(`Unknown option(s): ${unknown.map((name) => `--${name}`).join(", ")}`);
}

function assertPositionalCount(args: ParsedArguments, minimum: number, maximum: number, usage: string): void {
  const count = args.positionals.length;
  if (count < minimum || count > maximum) {
    const extras = count > maximum ? ` Unexpected positional argument(s): ${args.positionals.slice(maximum).join(" ")}.` : "";
    throw new Error(`Invalid positional arguments.${extras} Usage: ${usage}`);
  }
}

function listFlag(args: ParsedArguments, name: string): string[] {
  return (value(args, name) ?? "").split(",").map((item) => item.trim()).filter(Boolean);
}

function enumValue<T extends readonly string[]>(args: ParsedArguments, name: string, values: T, fallback?: T[number]): T[number] {
  const raw = value(args, name);
  if (raw === undefined && fallback !== undefined) return fallback;
  if (!raw || !isOneOf(values, raw)) throw new Error(`--${name} must be one of: ${values.join(", ")}`);
  return raw;
}

function show(valueToPrint: unknown, json = false): void {
  if (json || typeof valueToPrint !== "string") {
    console.log(JSON.stringify(valueToPrint, null, 2));
  } else {
    console.log(valueToPrint);
  }
}

function help(): string {
  return `Inner Company Stack (icstack)

Usage:
  icstack help
  icstack version | --version
  icstack [--cwd <path>] <command>
  icstack init [name] [--force]
  icstack status [--json]
  icstack next [--json]
  icstack unleash [--json]
  icstack skill <name> [--json]
  icstack context [--json]
  icstack project set [--thesis text] [--customer text]
  icstack stage set <stage>
  icstack evidence add --kind <kind> --claim <text> --source <locator> [--strength weak|moderate|strong] [--tags a,b] [--captured-at ISO-date-time]
  icstack assumption add --statement <text> --risk <low|medium|high> --test <text>
  icstack assumption update <id> --status <untested|testing|validated|invalidated> [--evidence id,id]
  icstack experiment add --name <name> --hypothesis <text> --metric <metric> --threshold <threshold> [--deadline ISO-date]
  icstack experiment start <id>
  icstack experiment complete <id> --result <text> --evidence <id,id>
  icstack experiment cancel <id> --result <reason> [--evidence <id,id>]
  icstack decision add --outcome <outcome> --rationale <text> --evidence <id,id> [--assumptions id,id] --next <action>
  icstack artifact create <type> [--title <title>]
  icstack artifact list [--json]
  icstack handoff check --from <skill> --to <skill> --artifact <path> [--headings "# A,## B"]
  icstack validate
  icstack skills [--json]
  icstack install [--host codex|claude|all] [--link] [--force]
  icstack uninstall [--host codex|claude|all]
  icstack doctor [--host codex|claude|all] [--json]
  icstack root
  icstack project-root
  icstack require-project

Decision outcomes: ${DECISION_OUTCOMES.join(", ")}
Stages: ${STAGES.join(", ")}
Evidence kinds: ${EVIDENCE_KINDS.join(", ")}`;
}

async function main(argv = process.argv.slice(2)): Promise<number> {
  const args = parseArguments(argv);
  const [command, subcommand, third] = args.positionals;
  const json = booleanFlag(args, "json");
  const cwd = nonEmptyOptionalValue(args, "cwd");
  if (cwd !== undefined) process.chdir(resolve(cwd));
  const packageRoot = await findPackageRoot(import.meta.dir);

  if (command === "version" || booleanFlag(args, "version")) {
    assertAllowedFlags(args, ["version"]);
    assertPositionalCount(args, command === "version" ? 1 : 0, command === "version" ? 1 : 0, "icstack --version");
    console.log(packageMetadata.version);
    return 0;
  }

  if (!command || command === "help" || command === "--help" || booleanFlag(args, "help")) {
    assertAllowedFlags(args, ["help"]);
    assertPositionalCount(args, command ? 1 : 0, command ? 1 : 0, "icstack help");
    console.log(help());
    return 0;
  }

  if (command === "root") {
    assertAllowedFlags(args, []);
    assertPositionalCount(args, 1, 1, "icstack root");
    console.log(packageRoot);
    return 0;
  }

  if (command === "project-root") {
    assertAllowedFlags(args, []);
    assertPositionalCount(args, 1, 1, "icstack project-root");
    const root = await findProjectRoot();
    if (!root) throw new Error("No .icstack project found.");
    console.log(root);
    return 0;
  }

  if (command === "init") {
    assertAllowedFlags(args, ["name", "force"]);
    assertPositionalCount(args, 1, 2, "icstack init [name]");
    const name = subcommand ?? value(args, "name") ?? "Untitled venture";
    const result = await initializeProject(process.cwd(), name, booleanFlag(args, "force"));
    const message = `Initialized ${result.project.name} in ${process.cwd()}/.icstack${result.backup_path ? `\nArchived prior state at ${result.backup_path}` : ""}`;
    show(json ? result : message, json);
    return 0;
  }

  if (command === "status" || command === "next") {
    assertAllowedFlags(args, []);
    assertPositionalCount(args, 1, 1, `icstack ${command}`);
    const status = await getStatus();
    if (json) show(status, true);
    else if (command === "next") console.log(`${status.recommended_skill}: ${status.next_action}`);
    else {
      console.log(`${status.project.name} — ${status.project.current_stage}`);
      console.log(`Evidence ${status.counts.evidence} · Assumptions ${status.counts.assumptions} · Experiments ${status.counts.experiments} · Decisions ${status.counts.decisions} · Artifacts ${status.counts.artifacts}`);
      if (status.blockers.length > 0) console.log(`Blockers:\n- ${status.blockers.join("\n- ")}`);
      console.log(`Next: ${status.recommended_skill} — ${status.next_action}`);
    }
    return 0;
  }

  if (command === "unleash") {
    assertAllowedFlags(args, []);
    assertPositionalCount(args, 1, 1, "icstack unleash");
    const projectRoot = await requireProjectRoot();
    const status = await getStatus(projectRoot);
    const contracts = await specialistContracts(packageRoot);
    const recommendedName = skillName(status.recommended_skill);
    const recommendedContract = contracts.find((candidate) => candidate.skill === recommendedName);
    if (!recommendedContract) throw new Error(`Status selected an unknown specialist: ${recommendedName}`);
    const result = {
      orchestrator: "unleash",
      project_root: projectRoot,
      skill_path: join(packageRoot, "skills", "unleash", "SKILL.md"),
      codex_invocation: "$unleash",
      claude_invocation: "/unleash",
      current_stage: status.project.current_stage,
      recommended_skill: status.recommended_skill,
      recommended_skill_path: join(packageRoot, "skills", recommendedContract.skill, "SKILL.md"),
      next_action: status.next_action,
      blockers: status.blockers,
    };
    if (json) show(result, true);
    else {
      console.log(`Orchestrator: $unleash (Codex) or /unleash (Claude Code)`);
      console.log(`Current bottleneck: ${status.recommended_skill} — ${status.next_action}`);
      console.log(`Skill contract: ${result.skill_path}`);
    }
    return 0;
  }

  if (command === "skill") {
    assertAllowedFlags(args, []);
    assertPositionalCount(args, 2, 2, "icstack skill <name>");
    const requested = skillName(subcommand ?? "");
    const contracts = await specialistContracts(packageRoot);
    const contract = contracts.find((candidate) => candidate.skill === requested);
    if (!contract) throw new Error(`Unknown specialist: ${requested || "(empty)"}`);
    const result = {
      skill: contract.skill,
      title: contract.title,
      stage: contract.stage,
      decision_responsibility: contract.decision_responsibility,
      artifact_template: contract.artifact_template,
      required_headings: contract.required_headings,
      handoff_targets: contract.handoff_targets,
      skill_path: join(packageRoot, "skills", contract.skill, "SKILL.md"),
      codex_invocation: `$${contract.skill}`,
      claude_invocation: `/${contract.skill}`,
    };
    if (json) show(result, true);
    else console.log(result.skill_path);
    return 0;
  }

  if (command === "context") {
    assertAllowedFlags(args, []);
    assertPositionalCount(args, 1, 1, "icstack context");
    show(await readContext(), true);
    return 0;
  }

  if (command === "project" && subcommand === "set") {
    assertAllowedFlags(args, ["thesis", "customer"]);
    assertPositionalCount(args, 2, 2, "icstack project set");
    const thesis = value(args, "thesis");
    const targetCustomer = value(args, "customer");
    if (!thesis && !targetCustomer) throw new Error("Provide --thesis and/or --customer.");
    show(await updateProject({ ...(thesis ? { thesis } : {}), ...(targetCustomer ? { target_customer: targetCustomer } : {}) }), true);
    return 0;
  }

  if (command === "stage" && subcommand === "set") {
    assertAllowedFlags(args, []);
    assertPositionalCount(args, 3, 3, "icstack stage set <stage>");
    if (!third || !isOneOf(STAGES, third)) throw new Error(`Stage must be one of: ${STAGES.join(", ")}`);
    show(await setStage(third), true);
    return 0;
  }

  if (command === "evidence" && subcommand === "add") {
    assertAllowedFlags(args, ["kind", "claim", "source", "strength", "tags", "captured-at"]);
    assertPositionalCount(args, 2, 2, "icstack evidence add");
    const kind = enumValue(args, "kind", EVIDENCE_KINDS);
    const strength = enumValue(args, "strength", ["weak", "moderate", "strong"] as const, "moderate") as EvidenceStrength;
    const capturedAt = value(args, "captured-at");
    const record = await addEvidence({
      kind,
      claim: value(args, "claim", true) ?? "",
      source: value(args, "source", true) ?? "",
      strength,
      tags: listFlag(args, "tags"),
      ...(capturedAt ? { capturedAt } : {}),
    });
    show(record, true);
    return 0;
  }

  if (command === "assumption" && subcommand === "add") {
    assertAllowedFlags(args, ["statement", "risk", "test"]);
    assertPositionalCount(args, 2, 2, "icstack assumption add");
    const risk = enumValue(args, "risk", ["low", "medium", "high"] as const) as AssumptionRisk;
    show(await addAssumption({
      statement: value(args, "statement", true) ?? "",
      risk,
      proposedTest: value(args, "test", true) ?? "",
    }), true);
    return 0;
  }

  if (command === "assumption" && subcommand === "update") {
    assertAllowedFlags(args, ["status", "evidence"]);
    assertPositionalCount(args, 3, 3, "icstack assumption update <id>");
    if (!third) throw new Error("Provide an assumption ID.");
    const status = enumValue(args, "status", ["untested", "testing", "validated", "invalidated"] as const) as AssumptionRecord["status"];
    const evidenceIds = args.flags.has("evidence") ? listFlag(args, "evidence") : undefined;
    show(await updateAssumption(third, status, evidenceIds), true);
    return 0;
  }

  if (command === "experiment" && subcommand === "add") {
    assertAllowedFlags(args, ["name", "hypothesis", "metric", "threshold", "deadline"]);
    assertPositionalCount(args, 2, 2, "icstack experiment add");
    const deadline = value(args, "deadline");
    show(await addExperiment({
      name: value(args, "name", true) ?? "",
      hypothesis: value(args, "hypothesis", true) ?? "",
      metric: value(args, "metric", true) ?? "",
      threshold: value(args, "threshold", true) ?? "",
      ...(deadline ? { deadline } : {}),
    }), true);
    return 0;
  }

  if (command === "experiment" && (subcommand === "start" || subcommand === "complete" || subcommand === "cancel")) {
    assertAllowedFlags(args, subcommand === "start" ? [] : ["result", "evidence"]);
    assertPositionalCount(args, 3, 3, `icstack experiment ${subcommand} <id>`);
    if (!third) throw new Error("Provide an experiment ID.");
    const status: ExperimentRecord["status"] = subcommand === "start" ? "running" : subcommand === "complete" ? "completed" : "cancelled";
    const result = value(args, "result");
    const evidenceIds = args.flags.has("evidence") ? listFlag(args, "evidence") : undefined;
    show(await updateExperiment(third, {
      status,
      ...(result ? { result } : {}),
      ...(evidenceIds ? { evidenceIds } : {}),
    }), true);
    return 0;
  }

  if (command === "decision" && subcommand === "add") {
    assertAllowedFlags(args, ["outcome", "rationale", "evidence", "assumptions", "next"]);
    assertPositionalCount(args, 2, 2, "icstack decision add");
    const outcome = enumValue(args, "outcome", DECISION_OUTCOMES);
    show(await addDecision({
      outcome,
      rationale: value(args, "rationale", true) ?? "",
      evidenceIds: listFlag(args, "evidence"),
      assumptionIds: listFlag(args, "assumptions"),
      nextAction: value(args, "next", true) ?? "",
    }), true);
    return 0;
  }

  if (command === "artifact" && subcommand === "create") {
    assertAllowedFlags(args, ["title"]);
    assertPositionalCount(args, 3, 3, "icstack artifact create <type>");
    if (!third) throw new Error("Provide an artifact type.");
    const artifact = await createArtifact(packageRoot, third, value(args, "title"));
    show(json ? { artifact } : `Created ${artifact}`, json);
    return 0;
  }

  if (command === "artifact" && subcommand === "list") {
    assertAllowedFlags(args, []);
    assertPositionalCount(args, 2, 2, "icstack artifact list");
    const artifacts = await listArtifacts();
    if (json) show(artifacts, true);
    else console.log(artifacts.length ? artifacts.map(artifactBasename).join("\n") : "No artifacts yet.");
    return 0;
  }

  if (command === "handoff" && subcommand === "check") {
    assertAllowedFlags(args, ["from", "to", "artifact", "headings"]);
    assertPositionalCount(args, 2, 2, "icstack handoff check");
    const contracts = await specialistContracts(packageRoot);
    const from = skillName(value(args, "from", true) ?? "");
    const to = skillName(value(args, "to", true) ?? "");
    const contract = contracts.find((candidate) => candidate.skill === from);
    if (!contract) throw new Error(`Unknown specialist: ${from}`);
    if (!contracts.some((candidate) => candidate.skill === to)) throw new Error(`Unknown specialist: ${to}`);
    if (!contract.handoff_targets.includes(to)) {
      throw new Error(`${from} is not authorized to hand off directly to ${to}. Allowed targets: ${contract.handoff_targets.join(", ")}`);
    }
    const headings = listFlag(args, "headings");
    const record = await recordHandoff({
      from,
      to,
      artifact: value(args, "artifact", true) ?? "",
      requiredHeadings: headings.length > 0 ? headings : contract.required_headings,
    });
    show(record, true);
    return record.accepted ? 0 : 2;
  }

  if (command === "validate") {
    assertAllowedFlags(args, []);
    assertPositionalCount(args, 1, 1, "icstack validate");
    const result = await validateProject();
    show(result, true);
    return result.valid ? 0 : 2;
  }

  if (command === "skills") {
    assertAllowedFlags(args, []);
    assertPositionalCount(args, 1, 1, "icstack skills");
    const names = await listSkillNames(packageRoot);
    if (json) show(names, true);
    else console.log(names.map((name) => `$${name}`).join("\n"));
    return 0;
  }

  if (command === "install" || command === "uninstall") {
    assertAllowedFlags(args, command === "install" ? ["host", "home", "force", "link"] : ["host", "home"]);
    assertPositionalCount(args, 1, 1, `icstack ${command} [--host codex|claude|all]`);
    const host = enumValue(args, "host", [...HOSTS, "all"] as const, "all") as HostSelection;
    const home = nonEmptyOptionalValue(args, "home");
    const options = {
      ...(home !== undefined ? { home } : {}),
      ...(command === "install" ? { force: booleanFlag(args, "force"), link: booleanFlag(args, "link") } : {}),
    };
    const result = command === "install"
      ? await install(packageRoot, host, options)
      : await uninstall(packageRoot, host, options);
    show(result, true);
    return 0;
  }

  if (command === "doctor") {
    assertAllowedFlags(args, ["home", "host"]);
    assertPositionalCount(args, 1, 1, "icstack doctor [--host codex|claude|all]");
    const userHome = nonEmptyOptionalValue(args, "home");
    const host = enumValue(args, "host", [...HOSTS, "all"] as const, "all") as HostSelection;
    const result = await doctor(packageRoot, userHome ?? undefined, host);
    show(result, true);
    return result.ok ? 0 : 2;
  }

  if (command === "require-project") {
    assertAllowedFlags(args, []);
    assertPositionalCount(args, 1, 1, "icstack require-project");
    console.log(await requireProjectRoot());
    return 0;
  }

  throw new Error(`Unknown command: ${args.positionals.join(" ")}\n\n${help()}`);
}

if (import.meta.main) {
  main().then((code) => {
    process.exitCode = code;
  }).catch((error: unknown) => {
    console.error(`icstack: ${error instanceof Error ? error.message : String(error)}`);
    process.exitCode = 1;
  });
}

export { main, parseArguments };
