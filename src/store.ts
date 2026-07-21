import { chmod, copyFile, lstat, readdir, realpath, rename, rm, writeFile } from "node:fs/promises";
import { basename, isAbsolute, join, relative, resolve, sep } from "node:path";
import {
  appendJsonLine,
  assertSafeStatePath,
  ensureDir,
  pathExists,
  readJson,
  readJsonLines,
  requireProjectRoot,
  rewriteJsonLines,
  STATE_DIR,
  writeJsonAtomic,
} from "./io.ts";
import {
  DECISION_OUTCOMES,
  EVIDENCE_KINDS,
  type AssumptionRecord,
  type AssumptionRisk,
  type DecisionOutcome,
  type DecisionRecord,
  type EvidenceKind,
  type EvidenceRecord,
  type EvidenceStrength,
  type ExperimentRecord,
  type HandoffRecord,
  SCHEMA_VERSION,
  STAGES,
  type Stage,
  type ValidationIssue,
  type ValidationResult,
  type VentureProject,
  type VentureStatus,
} from "./types.ts";

const FILES = {
  project: "project.json",
  evidence: "evidence.jsonl",
  assumptions: "assumptions.jsonl",
  experiments: "experiments.jsonl",
  decisions: "decisions.jsonl",
  handoffs: "handoffs.jsonl",
} as const;

function statePath(root: string, file: string): string {
  return join(root, STATE_DIR, file);
}

function now(): string {
  return new Date().toISOString();
}

function id(prefix: string): string {
  return `${prefix}_${crypto.randomUUID().replaceAll("-", "").slice(0, 12)}`;
}

function requireText(label: string, value: string): string {
  const trimmed = value.trim();
  if (!trimmed) throw new Error(`${label} cannot be empty.`);
  return trimmed;
}

function hasValidCalendarDate(year: number, month: number, day: number): boolean {
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

function isStrictIsoDate(value: string): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return false;
  return hasValidCalendarDate(Number(match[1]), Number(match[2]), Number(match[3]));
}

function isStrictIsoDateTime(value: string): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.\d{1,9})?(Z|[+-]\d{2}:\d{2})$/.exec(value);
  if (!match) return false;
  const [, year, month, day, hour, minute, second, zone] = match;
  if (!zone) return false;
  if (!hasValidCalendarDate(Number(year), Number(month), Number(day))) return false;
  if (Number(hour) > 23 || Number(minute) > 59 || Number(second) > 59) return false;
  if (zone !== "Z") {
    const [zoneHour, zoneMinute] = zone.slice(1).split(":").map(Number);
    if ((zoneHour ?? 24) > 23 || (zoneMinute ?? 60) > 59) return false;
  }
  return !Number.isNaN(Date.parse(value));
}

function requireIsoDateTime(label: string, value: string): string {
  const trimmed = requireText(label, value);
  if (!isStrictIsoDateTime(trimmed)) {
    throw new Error(`${label} must be an ISO-8601 date-time.`);
  }
  return trimmed;
}

function requireIsoDateOrDateTime(label: string, value: string): string {
  const trimmed = requireText(label, value);
  if (!isStrictIsoDate(trimmed) && !isStrictIsoDateTime(trimmed)) {
    throw new Error(`${label} must be an ISO-8601 date or date-time.`);
  }
  return trimmed;
}

function unique(values: string[]): string[] {
  return [...new Set(values)];
}

async function assertKnownIds<T extends { id: string }>(
  projectRoot: string,
  file: string,
  ids: string[],
  label: string,
): Promise<void> {
  const known = new Set((await readJsonLines<T>(statePath(projectRoot, file))).map((record) => record.id));
  const missing = ids.filter((recordId) => !known.has(recordId));
  if (missing.length > 0) throw new Error(`Unknown ${label} ID(s): ${missing.join(", ")}`);
}

export interface InitializationResult {
  project: VentureProject;
  backup_path: string | null;
}

export async function initializeProject(root: string, name: string, force = false): Promise<InitializationResult> {
  const projectName = requireText("Project name", name);
  const directory = statePath(root, "");
  const projectPath = statePath(root, FILES.project);
  const stateExists = await pathExists(directory);
  if (stateExists && !force) {
    throw new Error(`An icstack state directory already exists at ${root}. Use --force only when you intend to archive it and start a new project.`);
  }
  let backupPath: string | null = null;
  if (stateExists) {
    const backupRoot = join(root, ".icstack-backups");
    await ensureDir(backupRoot);
    const backupName = `${now().replaceAll(":", "-").replace(".", "-")}-${crypto.randomUUID().slice(0, 8)}`;
    backupPath = join(backupRoot, backupName);
    await rename(directory, backupPath);
  }
  const timestamp = now();
  const project: VentureProject = {
    schema_version: SCHEMA_VERSION,
    project_id: id("venture"),
    name: projectName,
    created_at: timestamp,
    updated_at: timestamp,
    current_stage: "orientation",
    thesis: null,
    target_customer: null,
  };
  try {
    await ensureDir(join(directory, "artifacts"));
    await writeJsonAtomic(projectPath, project);
    for (const file of [FILES.evidence, FILES.assumptions, FILES.experiments, FILES.decisions, FILES.handoffs]) {
      await writeFile(statePath(root, file), "", { mode: 0o600, flag: "wx" });
    }
  } catch (error) {
    if (backupPath) {
      await rm(directory, { recursive: true, force: true });
      await rename(backupPath, directory);
    }
    throw error;
  }
  return { project, backup_path: backupPath };
}

export async function getProject(root?: string): Promise<VentureProject> {
  const projectRoot = root ?? await requireProjectRoot();
  return readJson<VentureProject>(statePath(projectRoot, FILES.project));
}

export async function setStage(stage: Stage, root?: string): Promise<VentureProject> {
  const projectRoot = root ?? await requireProjectRoot();
  const project = await getProject(projectRoot);
  const updated = { ...project, current_stage: stage, updated_at: now() };
  await writeJsonAtomic(statePath(projectRoot, FILES.project), updated);
  return updated;
}

export async function updateProject(
  patch: { thesis?: string; target_customer?: string },
  root?: string,
): Promise<VentureProject> {
  const projectRoot = root ?? await requireProjectRoot();
  const project = await getProject(projectRoot);
  const updated: VentureProject = {
    ...project,
    ...(patch.thesis !== undefined ? { thesis: requireText("Thesis", patch.thesis) } : {}),
    ...(patch.target_customer !== undefined ? { target_customer: requireText("Target customer", patch.target_customer) } : {}),
    updated_at: now(),
  };
  await writeJsonAtomic(statePath(projectRoot, FILES.project), updated);
  return updated;
}

export async function addEvidence(
  input: {
    kind: EvidenceKind;
    claim: string;
    source: string;
    strength?: EvidenceStrength;
    tags?: string[];
    capturedAt?: string;
  },
  root?: string,
): Promise<EvidenceRecord> {
  const projectRoot = root ?? await requireProjectRoot();
  const record: EvidenceRecord = {
    schema_version: SCHEMA_VERSION,
    id: id("ev"),
    kind: input.kind,
    claim: requireText("Claim", input.claim),
    source: requireText("Source", input.source),
    captured_at: input.capturedAt ? requireIsoDateTime("Captured at", input.capturedAt) : now(),
    strength: input.strength ?? "moderate",
    tags: unique((input.tags ?? []).map((tag) => tag.trim()).filter(Boolean)),
    created_at: now(),
  };
  await appendJsonLine(statePath(projectRoot, FILES.evidence), record);
  return record;
}

export async function addAssumption(
  input: { statement: string; risk: AssumptionRisk; proposedTest: string },
  root?: string,
): Promise<AssumptionRecord> {
  const projectRoot = root ?? await requireProjectRoot();
  const timestamp = now();
  const record: AssumptionRecord = {
    schema_version: SCHEMA_VERSION,
    id: id("as"),
    statement: requireText("Assumption", input.statement),
    risk: input.risk,
    status: "untested",
    proposed_test: requireText("Proposed test", input.proposedTest),
    evidence_ids: [],
    created_at: timestamp,
    updated_at: timestamp,
  };
  await appendJsonLine(statePath(projectRoot, FILES.assumptions), record);
  return record;
}

export async function updateAssumption(
  assumptionId: string,
  status: AssumptionRecord["status"],
  evidenceIds?: string[],
  root?: string,
): Promise<AssumptionRecord> {
  const projectRoot = root ?? await requireProjectRoot();
  const records = await readJsonLines<AssumptionRecord>(statePath(projectRoot, FILES.assumptions));
  const index = records.findIndex((record) => record.id === assumptionId);
  if (index < 0) throw new Error(`Unknown assumption: ${assumptionId}`);
  const current = records[index];
  if (!current) throw new Error(`Unknown assumption: ${assumptionId}`);
  const uniqueEvidenceIds = evidenceIds === undefined ? current.evidence_ids : unique(evidenceIds);
  if ((status === "validated" || status === "invalidated") && uniqueEvidenceIds.length === 0) {
    throw new Error("Validated or invalidated assumptions require at least one evidence ID.");
  }
  await assertKnownIds<EvidenceRecord>(projectRoot, FILES.evidence, uniqueEvidenceIds, "evidence");
  const updated: AssumptionRecord = {
    ...current,
    status,
    evidence_ids: uniqueEvidenceIds,
    updated_at: now(),
  };
  records[index] = updated;
  await rewriteJsonLines(statePath(projectRoot, FILES.assumptions), records);
  return updated;
}

export async function addExperiment(
  input: { name: string; hypothesis: string; metric: string; threshold: string; deadline?: string },
  root?: string,
): Promise<ExperimentRecord> {
  const projectRoot = root ?? await requireProjectRoot();
  const timestamp = now();
  const record: ExperimentRecord = {
    schema_version: SCHEMA_VERSION,
    id: id("xp"),
    name: requireText("Experiment name", input.name),
    hypothesis: requireText("Hypothesis", input.hypothesis),
    metric: requireText("Metric", input.metric),
    threshold: requireText("Threshold", input.threshold),
    status: "planned",
    deadline: input.deadline ? requireIsoDateOrDateTime("Deadline", input.deadline) : null,
    result: null,
    evidence_ids: [],
    created_at: timestamp,
    updated_at: timestamp,
  };
  await appendJsonLine(statePath(projectRoot, FILES.experiments), record);
  return record;
}

export async function updateExperiment(
  experimentId: string,
  input: { status: ExperimentRecord["status"]; result?: string; evidenceIds?: string[] },
  root?: string,
): Promise<ExperimentRecord> {
  const projectRoot = root ?? await requireProjectRoot();
  const evidenceIds = unique(input.evidenceIds ?? []);
  const records = await readJsonLines<ExperimentRecord>(statePath(projectRoot, FILES.experiments));
  const index = records.findIndex((record) => record.id === experimentId);
  if (index < 0) throw new Error(`Unknown experiment: ${experimentId}`);
  const current = records[index];
  if (!current) throw new Error(`Unknown experiment: ${experimentId}`);
  const transitions: Record<ExperimentRecord["status"], ExperimentRecord["status"][]> = {
    planned: ["running", "cancelled"],
    running: ["completed", "cancelled"],
    completed: [],
    cancelled: [],
  };
  if (!transitions[current.status].includes(input.status)) {
    throw new Error(`Invalid experiment transition: ${current.status} -> ${input.status}.`);
  }
  const retainedEvidenceIds = input.evidenceIds === undefined ? current.evidence_ids : evidenceIds;
  if (input.status === "completed" && (!input.result?.trim() || retainedEvidenceIds.length === 0)) {
    throw new Error("A completed experiment requires a result and at least one evidence ID.");
  }
  if (input.status === "cancelled" && !input.result?.trim()) {
    throw new Error("A cancelled experiment requires a reason in --result.");
  }
  await assertKnownIds<EvidenceRecord>(projectRoot, FILES.evidence, retainedEvidenceIds, "evidence");
  const updated: ExperimentRecord = {
    ...current,
    status: input.status,
    result: input.result?.trim() || current.result,
    evidence_ids: retainedEvidenceIds,
    updated_at: now(),
  };
  records[index] = updated;
  await rewriteJsonLines(statePath(projectRoot, FILES.experiments), records);
  return updated;
}

export async function addDecision(
  input: {
    outcome: DecisionOutcome;
    rationale: string;
    evidenceIds: string[];
    assumptionIds?: string[];
    nextAction: string;
  },
  root?: string,
): Promise<DecisionRecord> {
  const projectRoot = root ?? await requireProjectRoot();
  if (input.evidenceIds.length === 0) throw new Error("A strategic decision requires at least one evidence ID.");
  await assertKnownIds<EvidenceRecord>(projectRoot, FILES.evidence, input.evidenceIds, "evidence");
  await assertKnownIds<AssumptionRecord>(projectRoot, FILES.assumptions, input.assumptionIds ?? [], "assumption");
  const record: DecisionRecord = {
    schema_version: SCHEMA_VERSION,
    id: id("dc"),
    outcome: input.outcome,
    rationale: requireText("Rationale", input.rationale),
    evidence_ids: unique(input.evidenceIds),
    assumption_ids: unique(input.assumptionIds ?? []),
    next_action: requireText("Next action", input.nextAction),
    decided_at: now(),
  };
  await appendJsonLine(statePath(projectRoot, FILES.decisions), record);
  return record;
}

export async function createArtifact(
  packageRoot: string,
  type: string,
  title?: string,
  root?: string,
): Promise<string> {
  const projectRoot = root ?? await requireProjectRoot();
  await assertSafeStatePath(statePath(projectRoot, "artifacts"));
  const safeType = type.toLowerCase().replace(/[^a-z0-9-]/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
  if (!safeType) throw new Error("Artifact type is invalid.");
  const registry = await readJson<{
    specialists: Array<{ skill: string; artifact_template: string }>;
  }>(join(packageRoot, "references", "specialists.json"));
  const contract = registry.specialists.find((candidate) => {
    const artifactType = candidate.artifact_template.replace(/\.md$/, "");
    return candidate.skill === safeType || candidate.skill === `unleash-${safeType}` || artifactType === safeType;
  });
  if (!contract) throw new Error(`Unknown artifact type or specialist: ${type}`);
  const artifactType = contract.artifact_template.replace(/\.md$/, "");
  const template = join(packageRoot, "templates", "artifacts", contract.artifact_template);
  if (!(await pathExists(template))) throw new Error(`Artifact template is missing: ${contract.artifact_template}`);
  const createdAt = now();
  const filenameTimestamp = createdAt.replaceAll(":", "-").replace(".", "-");
  const artifactId = id("art");
  const destination = statePath(projectRoot, join("artifacts", `${filenameTimestamp}-${artifactType}-${artifactId.slice(-6)}.md`));
  await copyFile(template, destination);
  await chmod(destination, 0o600);
  const project = await getProject(projectRoot);
  const raw = await Bun.file(destination).text();
  const rendered = raw
    .replaceAll("{{TITLE}}", title?.trim() || artifactType.split("-").map((word) => word[0]?.toUpperCase() + word.slice(1)).join(" "))
    .replaceAll("{{DATE}}", createdAt)
    .replaceAll("{{ARTIFACT_ID}}", artifactId)
    .replaceAll("{{PROJECT_ID}}", project.project_id)
    .replaceAll("{{SPECIALIST}}", contract.skill);
  if (/\{\{[A-Z0-9_]+\}\}/.test(rendered)) throw new Error(`Artifact template contains an unresolved placeholder: ${contract.artifact_template}`);
  await Bun.write(destination, rendered);
  return destination;
}

export async function listArtifacts(root?: string): Promise<string[]> {
  const projectRoot = root ?? await requireProjectRoot();
  const directory = statePath(projectRoot, "artifacts");
  await assertSafeStatePath(directory);
  if (!(await pathExists(directory))) return [];
  return (await readdir(directory, { withFileTypes: true }))
    .filter((entry) => entry.isFile())
    .map((entry) => join(directory, entry.name))
    .sort();
}

const STAGE_NEXT: Record<Stage, { skill: string; action: string }> = {
  orientation: { skill: "$unleash", action: "Map your goals, constraints, and current evidence." },
  opportunity: { skill: "$unleash-needs", action: "Build and rank a portfolio of unmet needs before choosing one." },
  "founder-fit": { skill: "$unleash-stars", action: "Map your STARS and identify opportunities unusually suited to you." },
  research: { skill: "$unleash-market", action: "Research the market and record source-backed observations." },
  validation: { skill: "$unleash-interviews", action: "Interview or observe a real target customer and capture behavior." },
  advantage: { skill: "$unleash-advantage", action: "Prove a meaningful, defensible difference against the status quo." },
  solution: { skill: "$unleash-wedge", action: "Define the narrowest valuable solution and what it deliberately excludes." },
  experiment: { skill: "$unleash-experiment", action: "Run the cheapest decisive test of the riskiest assumption." },
  product: { skill: "$unleash-prd", action: "Turn validated evidence into an implementation-ready product requirement." },
  build: { skill: "$unleash-build", action: "Inspect the repository, implement the approved slice, and run its tests." },
  launch: { skill: "$unleash-launch", action: "Prepare the launch surface and direct outreach to the first customers." },
  measure: { skill: "$unleash-measure", action: "Measure observed behavior against the experiment threshold." },
  decision: { skill: "$unleash-decision", action: "Choose continue, narrow, redesign, experiment, pivot, or stop." },
  scale: { skill: "$unleash-scale", action: "Verify repeatability, economics, quality, and capacity before expanding." },
};

function deadlineHasPassed(deadline: string, current = new Date()): boolean {
  if (isStrictIsoDate(deadline)) {
    const [year, month, day] = deadline.split("-").map(Number);
    if (year === undefined || month === undefined || day === undefined) return false;
    // A date-only deadline names a local calendar day. It remains live until the
    // next local midnight, including across daylight-saving transitions.
    return current.getTime() >= new Date(year, month - 1, day + 1).getTime();
  }
  return current.getTime() > Date.parse(deadline);
}

function unresolvedHandoffs(projectRoot: string, handoffs: HandoffRecord[]): HandoffRecord[] {
  const latestByRouteAndArtifact = new Map<string, { record: HandoffRecord; index: number }>();
  const artifactRoot = resolve(projectRoot, STATE_DIR, "artifacts");
  handoffs.forEach((record, index) => {
    const artifact = resolvedHandoffArtifact(projectRoot, record.artifact);
    const relationship = relative(artifactRoot, artifact);
    const identity = relationship === "" || relationship === ".." || relationship.startsWith(`..${sep}`) || isAbsolute(relationship)
      ? artifact
      : relationship;
    latestByRouteAndArtifact.set(`${record.from}\0${record.to}\0${identity}`, { record, index });
  });
  return [...latestByRouteAndArtifact.values()]
    .filter(({ record }) => !record.accepted)
    .sort((left, right) => left.index - right.index)
    .map(({ record }) => record);
}

function decisionRoute(project: VentureProject, decision: DecisionRecord): { skill: string; action: string } {
  const skill = decision.outcome === "stop"
    ? "$unleash-context"
    : decision.outcome === "pivot"
      ? "$unleash-needs"
      : decision.outcome === "narrow"
        ? "$unleash-wedge"
        : decision.outcome === "redesign"
          ? "$unleash-prd"
          : decision.outcome === "run-another-experiment"
            ? "$unleash-experiment"
            : STAGE_NEXT[project.current_stage].skill;
  return {
    skill,
    action: `Execute the latest ${decision.outcome} decision: ${decision.next_action}`,
  };
}

export async function getStatus(root?: string): Promise<VentureStatus> {
  const projectRoot = root ?? await requireProjectRoot();
  const [project, evidence, assumptions, experiments, decisions, handoffs, artifacts] = await Promise.all([
    getProject(projectRoot),
    readJsonLines<EvidenceRecord>(statePath(projectRoot, FILES.evidence)),
    readJsonLines<AssumptionRecord>(statePath(projectRoot, FILES.assumptions)),
    readJsonLines<ExperimentRecord>(statePath(projectRoot, FILES.experiments)),
    readJsonLines<DecisionRecord>(statePath(projectRoot, FILES.decisions)),
    readJsonLines<HandoffRecord>(statePath(projectRoot, FILES.handoffs)),
    listArtifacts(projectRoot),
  ]);
  const blockers: string[] = [];
  const untestedHighRisk = assumptions.filter((assumption) => assumption.risk === "high" && assumption.status === "untested");
  if (untestedHighRisk.length > 0) blockers.push(`${untestedHighRisk.length} high-risk assumption(s) remain untested.`);
  const staleExperiments = experiments.filter((experiment) =>
    experiment.status !== "completed" && experiment.status !== "cancelled" && experiment.deadline && deadlineHasPassed(experiment.deadline)
  );
  if (staleExperiments.length > 0) blockers.push(`${staleExperiments.length} experiment(s) are past their deadline.`);
  if (project.current_stage !== "orientation" && evidence.length === 0) blockers.push("No evidence has been recorded.");
  const unresolved = unresolvedHandoffs(projectRoot, handoffs);
  if (unresolved.length > 0) blockers.push(`${unresolved.length} handoff(s) remain unresolved.`);
  const latestDecision = decisions.at(-1) ?? null;
  const terminalDecision = latestDecision && (latestDecision.outcome === "stop" || latestDecision.outcome === "pivot")
    ? latestDecision
    : null;
  const latestRejectedHandoff = unresolved.at(-1);
  const next = terminalDecision
    ? decisionRoute(project, terminalDecision)
    : latestRejectedHandoff
      ? {
          skill: `$${latestRejectedHandoff.from.replace(/^\$/, "")}`,
          action: `Repair handoff ${latestRejectedHandoff.id} to $${latestRejectedHandoff.to.replace(/^\$/, "")}; missing: ${latestRejectedHandoff.missing.join(", ") || "receiver acceptance"}.`,
        }
      : staleExperiments.length > 0
        ? { skill: "$unleash-measure", action: `Score or close ${staleExperiments.length} experiment(s) that passed their deadline.` }
        : untestedHighRisk.length > 0
          ? { skill: "$unleash-experiment", action: `Design the cheapest decisive test for ${untestedHighRisk.length} untested high-risk assumption(s).` }
          : project.current_stage !== "orientation" && evidence.length === 0
            ? { skill: "$unleash-market", action: "Record source-backed observations before continuing stage work." }
            : latestDecision
              ? decisionRoute(project, latestDecision)
              : STAGE_NEXT[project.current_stage];
  return {
    project,
    counts: {
      evidence: evidence.length,
      assumptions: assumptions.length,
      experiments: experiments.length,
      decisions: decisions.length,
      artifacts: artifacts.length,
    },
    blockers,
    latest_decision: latestDecision,
    recommended_skill: next.skill,
    next_action: next.action,
  };
}

export async function recordHandoff(
  input: { from: string; to: string; artifact: string; requiredHeadings: string[] },
  root?: string,
): Promise<HandoffRecord> {
  const projectRoot = root ?? await requireProjectRoot();
  await assertSafeStatePath(statePath(projectRoot, "artifacts"));
  const artifact = resolve(projectRoot, input.artifact);
  const artifactRoot = resolve(projectRoot, STATE_DIR, "artifacts");
  const relationship = relative(artifactRoot, artifact);
  if (relationship === ".." || relationship.startsWith(`..${sep}`) || isAbsolute(relationship)) {
    throw new Error(`Handoff artifacts must be inside ${artifactRoot}.`);
  }
  const missing: string[] = [];
  if (!(await pathExists(artifact))) {
    missing.push("artifact-file");
  } else {
    const [realArtifactRoot, realArtifact] = await Promise.all([realpath(artifactRoot), realpath(artifact)]);
    const realRelationship = relative(realArtifactRoot, realArtifact);
    if (realRelationship === ".." || realRelationship.startsWith(`..${sep}`) || isAbsolute(realRelationship)) {
      throw new Error(`Handoff artifacts may not resolve outside ${artifactRoot}.`);
    }
    if (input.requiredHeadings.length === 0) throw new Error("A handoff check requires at least one acceptance heading.");
    const text = await Bun.file(artifact).text();
    const lines = text.split(/\r?\n/).map((line) => line.trimEnd());
    const exactLines = new Set(lines.map((line) => line.trim()));
    const headings = new Set(lines.flatMap((line) => {
      const match = /^ {0,3}(#{1,6})[\t ]+(.+?)[\t ]*#*[\t ]*$/.exec(line);
      return match ? [`${match[1]} ${match[2]?.trim()}`] : [];
    }));
    for (const heading of input.requiredHeadings) {
      const expected = heading.trim();
      const present = expected.startsWith("#") ? headings.has(expected) : exactLines.has(expected);
      if (!present) missing.push(heading);
    }
  }
  const record: HandoffRecord = {
    schema_version: SCHEMA_VERSION,
    id: id("ho"),
    from: requireText("From specialist", input.from),
    to: requireText("To specialist", input.to),
    artifact: relative(projectRoot, artifact),
    accepted: missing.length === 0,
    missing,
    checked_at: now(),
  };
  await appendJsonLine(statePath(projectRoot, FILES.handoffs), record);
  return record;
}

function resolvedHandoffArtifact(projectRoot: string, storedPath: string): string {
  if (!isAbsolute(storedPath)) return resolve(projectRoot, storedPath);
  const artifactRoot = resolve(projectRoot, STATE_DIR, "artifacts");
  const directRelationship = relative(artifactRoot, storedPath);
  if (directRelationship === "" || (directRelationship !== ".." && !directRelationship.startsWith(`..${sep}`) && !isAbsolute(directRelationship))) {
    return resolve(storedPath);
  }
  const parts = storedPath.split(/[\\/]+/);
  let marker = -1;
  for (let index = 0; index < parts.length - 1; index += 1) {
    if (parts[index] === STATE_DIR && parts[index + 1] === "artifacts") marker = index;
  }
  const suffix = marker >= 0 ? parts.slice(marker + 2).filter(Boolean) : [];
  if (suffix.length === 0 || suffix.some((part) => part === "." || part === "..")) return resolve(storedPath);
  return resolve(artifactRoot, ...suffix);
}

function validateCommon(record: unknown, file: string, line: number): ValidationIssue[] {
  if (!record || typeof record !== "object" || Array.isArray(record)) return [{ file, line, message: "Record must be a JSON object." }];
  const object = record as Record<string, unknown>;
  const issues: ValidationIssue[] = [];
  if (object.schema_version !== SCHEMA_VERSION) issues.push({ file, line, message: `schema_version must be ${SCHEMA_VERSION}.` });
  if (typeof object.id !== "string" || !object.id) issues.push({ file, line, message: "id must be a non-empty string." });
  return issues;
}

type RecordFile = "evidence" | "assumptions" | "experiments" | "decisions" | "handoffs";

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function isIsoDateTime(value: unknown): value is string {
  return isNonEmptyString(value) && isStrictIsoDateTime(value);
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}

function validateUniqueStrings(value: unknown, field: string, file: string, line: number): ValidationIssue[] {
  if (!isStringArray(value)) return [{ file, line, message: `${field} must be an array of strings.` }];
  if (new Set(value).size !== value.length) return [{ file, line, message: `${field} must not contain duplicates.` }];
  return [];
}

function validateStringItems(
  value: unknown,
  field: string,
  predicate: (item: string) => boolean,
  expectation: string,
  file: string,
  line: number,
): ValidationIssue[] {
  if (!isStringArray(value) || value.every(predicate)) return [];
  return [{ file, line, message: `${field} entries must ${expectation}.` }];
}

const RECORD_FIELDS: Record<RecordFile, ReadonlySet<string>> = {
  evidence: new Set(["schema_version", "id", "kind", "claim", "source", "captured_at", "strength", "tags", "created_at"]),
  assumptions: new Set(["schema_version", "id", "statement", "risk", "status", "proposed_test", "evidence_ids", "created_at", "updated_at"]),
  experiments: new Set(["schema_version", "id", "name", "hypothesis", "metric", "threshold", "status", "deadline", "result", "evidence_ids", "created_at", "updated_at"]),
  decisions: new Set(["schema_version", "id", "outcome", "rationale", "evidence_ids", "assumption_ids", "next_action", "decided_at"]),
  handoffs: new Set(["schema_version", "id", "from", "to", "artifact", "accepted", "missing", "checked_at"]),
};

function validateRecordShape(record: unknown, kind: RecordFile, file: string, line: number): ValidationIssue[] {
  const issues = validateCommon(record, file, line);
  if (!record || typeof record !== "object" || Array.isArray(record)) return issues;
  const value = record as Record<string, unknown>;
  const unsupported = Object.keys(value).filter((field) => !RECORD_FIELDS[kind].has(field));
  if (unsupported.length > 0) issues.push({ file, line, message: `Unsupported field(s): ${unsupported.join(", ")}.` });
  const text = (field: string): void => {
    if (!isNonEmptyString(value[field])) issues.push({ file, line, message: `${field} must be a non-empty string.` });
  };
  const timestamp = (field: string): void => {
    if (!isIsoDateTime(value[field])) issues.push({ file, line, message: `${field} must be an ISO-8601 date-time.` });
  };
  const id = value.id;

  if (kind === "evidence") {
    if (typeof id !== "string" || !/^ev_[a-f0-9]{12}$/.test(id)) issues.push({ file, line, message: "id must be an ev_ identifier." });
    text("claim");
    text("source");
    timestamp("captured_at");
    timestamp("created_at");
    if (!EVIDENCE_KINDS.includes(value.kind as never)) issues.push({ file, line, message: `kind must be one of: ${EVIDENCE_KINDS.join(", ")}.` });
    if (!["weak", "moderate", "strong"].includes(String(value.strength))) issues.push({ file, line, message: "strength must be weak, moderate, or strong." });
    issues.push(...validateUniqueStrings(value.tags, "tags", file, line));
    issues.push(...validateStringItems(value.tags, "tags", isNonEmptyString, "be non-empty strings", file, line));
  }

  if (kind === "assumptions") {
    if (typeof id !== "string" || !/^as_[a-f0-9]{12}$/.test(id)) issues.push({ file, line, message: "id must be an as_ identifier." });
    text("statement");
    text("proposed_test");
    timestamp("created_at");
    timestamp("updated_at");
    if (!["low", "medium", "high"].includes(String(value.risk))) issues.push({ file, line, message: "risk must be low, medium, or high." });
    if (!["untested", "testing", "validated", "invalidated"].includes(String(value.status))) issues.push({ file, line, message: "assumption status is invalid." });
    issues.push(...validateUniqueStrings(value.evidence_ids, "evidence_ids", file, line));
    issues.push(...validateStringItems(value.evidence_ids, "evidence_ids", (item) => /^ev_[a-f0-9]{12}$/.test(item), "be ev_ identifiers", file, line));
  }

  if (kind === "experiments") {
    if (typeof id !== "string" || !/^xp_[a-f0-9]{12}$/.test(id)) issues.push({ file, line, message: "id must be an xp_ identifier." });
    text("name");
    text("hypothesis");
    text("metric");
    text("threshold");
    timestamp("created_at");
    timestamp("updated_at");
    if (!["planned", "running", "completed", "cancelled"].includes(String(value.status))) issues.push({ file, line, message: "experiment status is invalid." });
    if (value.deadline !== null && (!isNonEmptyString(value.deadline) || (!isStrictIsoDate(value.deadline) && !isStrictIsoDateTime(value.deadline)))) {
      issues.push({ file, line, message: "deadline must be null or an ISO-8601 date or date-time." });
    }
    if (value.result !== null && typeof value.result !== "string") issues.push({ file, line, message: "result must be a string or null." });
    if ((value.status === "completed" || value.status === "cancelled") && !isNonEmptyString(value.result)) {
      issues.push({ file, line, message: `${value.status} experiments require a non-empty result or reason.` });
    }
    issues.push(...validateUniqueStrings(value.evidence_ids, "evidence_ids", file, line));
    issues.push(...validateStringItems(value.evidence_ids, "evidence_ids", (item) => /^ev_[a-f0-9]{12}$/.test(item), "be ev_ identifiers", file, line));
  }

  if (kind === "decisions") {
    if (typeof id !== "string" || !/^dc_[a-f0-9]{12}$/.test(id)) issues.push({ file, line, message: "id must be a dc_ identifier." });
    text("rationale");
    text("next_action");
    timestamp("decided_at");
    if (!DECISION_OUTCOMES.includes(value.outcome as never)) issues.push({ file, line, message: `outcome must be one of: ${DECISION_OUTCOMES.join(", ")}.` });
    issues.push(...validateUniqueStrings(value.evidence_ids, "evidence_ids", file, line));
    issues.push(...validateUniqueStrings(value.assumption_ids, "assumption_ids", file, line));
    issues.push(...validateStringItems(value.evidence_ids, "evidence_ids", (item) => /^ev_[a-f0-9]{12}$/.test(item), "be ev_ identifiers", file, line));
    issues.push(...validateStringItems(value.assumption_ids, "assumption_ids", (item) => /^as_[a-f0-9]{12}$/.test(item), "be as_ identifiers", file, line));
  }

  if (kind === "handoffs") {
    if (typeof id !== "string" || !/^ho_[a-f0-9]{12}$/.test(id)) issues.push({ file, line, message: "id must be a ho_ identifier." });
    text("from");
    text("to");
    text("artifact");
    timestamp("checked_at");
    if (typeof value.from !== "string" || !/^unleash(?:-[a-z0-9]+)*$/.test(value.from)) issues.push({ file, line, message: "from must be an unleash specialist identifier." });
    if (typeof value.to !== "string" || !/^unleash(?:-[a-z0-9]+)*$/.test(value.to)) issues.push({ file, line, message: "to must be an unleash specialist identifier." });
    if (typeof value.accepted !== "boolean") issues.push({ file, line, message: "accepted must be a boolean." });
    issues.push(...validateUniqueStrings(value.missing, "missing", file, line));
    issues.push(...validateStringItems(value.missing, "missing", isNonEmptyString, "be non-empty strings", file, line));
    if (value.accepted === true && Array.isArray(value.missing) && value.missing.length > 0) {
      issues.push({ file, line, message: "an accepted handoff cannot have missing acceptance fields." });
    }
    if (value.accepted === false && Array.isArray(value.missing) && value.missing.length === 0) {
      issues.push({ file, line, message: "a rejected handoff must identify at least one missing acceptance field." });
    }
  }
  return issues;
}

export async function validateProject(root?: string): Promise<ValidationResult> {
  const projectRoot = root ?? await requireProjectRoot();
  const issues: ValidationIssue[] = [];
  const projectFile = statePath(projectRoot, FILES.project);
  try {
    const project = await readJson<VentureProject>(projectFile);
    const projectFields = new Set(["schema_version", "project_id", "name", "created_at", "updated_at", "current_stage", "thesis", "target_customer"]);
    const unsupported = Object.keys(project).filter((field) => !projectFields.has(field));
    if (unsupported.length > 0) issues.push({ file: projectFile, message: `Unsupported field(s): ${unsupported.join(", ")}.` });
    if (project.schema_version !== SCHEMA_VERSION) issues.push({ file: projectFile, message: `schema_version must be ${SCHEMA_VERSION}.` });
    if (!/^venture_[a-f0-9]{12}$/.test(project.project_id)) issues.push({ file: projectFile, message: "project_id is invalid." });
    if (!project.name?.trim()) issues.push({ file: projectFile, message: "name must be present." });
    if (!isIsoDateTime(project.created_at) || !isIsoDateTime(project.updated_at)) issues.push({ file: projectFile, message: "project timestamps must be ISO-8601 date-times." });
    if (!STAGES.includes(project.current_stage)) issues.push({ file: projectFile, message: `current_stage must be one of: ${STAGES.join(", ")}.` });
    if (project.thesis !== null && !isNonEmptyString(project.thesis)) issues.push({ file: projectFile, message: "thesis must be a non-empty string or null." });
    if (project.target_customer !== null && !isNonEmptyString(project.target_customer)) issues.push({ file: projectFile, message: "target_customer must be a non-empty string or null." });
  } catch (error) {
    issues.push({ file: projectFile, message: error instanceof Error ? error.message : String(error) });
  }
  for (const file of [FILES.evidence, FILES.assumptions, FILES.experiments, FILES.decisions, FILES.handoffs]) {
    const path = statePath(projectRoot, file);
    if (!(await pathExists(path))) {
      issues.push({ file: path, message: "Required state file is missing." });
      continue;
    }
    try {
      if (!(await lstat(path)).isFile()) {
        issues.push({ file: path, message: "Required state path must be a regular file." });
        continue;
      }
    } catch (error) {
      issues.push({ file: path, message: error instanceof Error ? error.message : String(error) });
      continue;
    }
    let raw: string;
    try {
      raw = await Bun.file(path).text();
    } catch (error) {
      issues.push({ file: path, message: error instanceof Error ? error.message : String(error) });
      continue;
    }
    raw.split("\n").forEach((line, index) => {
      if (!line.trim()) return;
      try {
        const parsed = JSON.parse(line) as unknown;
        const kind = file.replace(".jsonl", "") as RecordFile;
        issues.push(...validateRecordShape(parsed, kind, path, index + 1));
      } catch (error) {
        issues.push({ file: path, line: index + 1, message: error instanceof Error ? error.message : String(error) });
      }
    });
  }
  try {
    const [evidence, assumptions, experiments, decisions, handoffs] = await Promise.all([
      readJsonLines<EvidenceRecord>(statePath(projectRoot, FILES.evidence)),
      readJsonLines<AssumptionRecord>(statePath(projectRoot, FILES.assumptions)),
      readJsonLines<ExperimentRecord>(statePath(projectRoot, FILES.experiments)),
      readJsonLines<DecisionRecord>(statePath(projectRoot, FILES.decisions)),
      readJsonLines<HandoffRecord>(statePath(projectRoot, FILES.handoffs)),
    ]);
    const evidenceIds = new Set(evidence.map((record) => record.id));
    const assumptionIds = new Set(assumptions.map((record) => record.id));
    const duplicateIds = (records: ReadonlyArray<{ id: string }>): string[] => {
      const seen = new Set<string>();
      const duplicates = new Set<string>();
      for (const record of records) {
        if (seen.has(record.id)) duplicates.add(record.id);
        seen.add(record.id);
      }
      return [...duplicates];
    };
    for (const [file, records] of [
      [FILES.evidence, evidence],
      [FILES.assumptions, assumptions],
      [FILES.experiments, experiments],
      [FILES.decisions, decisions],
      [FILES.handoffs, handoffs],
    ] as const) {
      const duplicates = duplicateIds(records);
      if (duplicates.length > 0) issues.push({ file: statePath(projectRoot, file), message: `Duplicate record ID(s): ${duplicates.join(", ")}` });
    }
    const checkEvidence = (file: string, recordId: string, ids: string[]): void => {
      const missing = ids.filter((evidenceId) => !evidenceIds.has(evidenceId));
      if (missing.length > 0) issues.push({ file, message: `${recordId} refers to unknown evidence: ${missing.join(", ")}` });
    };
    for (const record of assumptions) {
      checkEvidence(statePath(projectRoot, FILES.assumptions), record.id, record.evidence_ids);
      if ((record.status === "validated" || record.status === "invalidated") && record.evidence_ids.length === 0) {
        issues.push({ file: statePath(projectRoot, FILES.assumptions), message: `${record.id} is ${record.status} without evidence.` });
      }
    }
    for (const record of experiments) {
      checkEvidence(statePath(projectRoot, FILES.experiments), record.id, record.evidence_ids);
      if (record.status === "completed" && (!record.result?.trim() || record.evidence_ids.length === 0)) {
        issues.push({ file: statePath(projectRoot, FILES.experiments), message: `${record.id} is completed without a result and evidence.` });
      }
      if (record.status === "cancelled" && !record.result?.trim()) {
        issues.push({ file: statePath(projectRoot, FILES.experiments), message: `${record.id} is cancelled without a reason.` });
      }
    }
    for (const record of decisions) {
      checkEvidence(statePath(projectRoot, FILES.decisions), record.id, record.evidence_ids);
      const missingAssumptions = record.assumption_ids.filter((assumptionId) => !assumptionIds.has(assumptionId));
      if (missingAssumptions.length > 0) {
        issues.push({ file: statePath(projectRoot, FILES.decisions), message: `${record.id} refers to unknown assumptions: ${missingAssumptions.join(", ")}` });
      }
      if (record.evidence_ids.length === 0) issues.push({ file: statePath(projectRoot, FILES.decisions), message: `${record.id} has no evidence.` });
    }
    const artifactRoot = resolve(projectRoot, STATE_DIR, "artifacts");
    for (const record of handoffs) {
      const artifact = resolvedHandoffArtifact(projectRoot, record.artifact);
      const relationship = relative(artifactRoot, artifact);
      if (relationship === ".." || relationship.startsWith(`..${sep}`) || isAbsolute(relationship)) {
        issues.push({ file: statePath(projectRoot, FILES.handoffs), message: `${record.id} refers to an artifact outside the project artifact directory.` });
      } else if (!(await pathExists(artifact))) {
        issues.push({ file: statePath(projectRoot, FILES.handoffs), message: `${record.id} refers to a missing artifact.` });
      } else {
        try {
          const [realArtifactRoot, realArtifact] = await Promise.all([realpath(artifactRoot), realpath(artifact)]);
          const realRelationship = relative(realArtifactRoot, realArtifact);
          if (realRelationship === ".." || realRelationship.startsWith(`..${sep}`) || isAbsolute(realRelationship)) {
            issues.push({ file: statePath(projectRoot, FILES.handoffs), message: `${record.id} resolves to an artifact outside the project artifact directory.` });
          }
        } catch (error) {
          issues.push({ file: statePath(projectRoot, FILES.handoffs), message: `${record.id} artifact resolution failed: ${error instanceof Error ? error.message : String(error)}` });
        }
      }
    }
  } catch (error) {
    issues.push({ file: statePath(projectRoot, ""), message: `Cross-reference validation failed: ${error instanceof Error ? error.message : String(error)}` });
  }
  return { valid: issues.length === 0, issues };
}

export async function readContext(root?: string): Promise<Record<string, unknown>> {
  const projectRoot = root ?? await requireProjectRoot();
  const [status, evidence, assumptions, experiments, decisions, handoffs] = await Promise.all([
    getStatus(projectRoot),
    readJsonLines<EvidenceRecord>(statePath(projectRoot, FILES.evidence)),
    readJsonLines<AssumptionRecord>(statePath(projectRoot, FILES.assumptions)),
    readJsonLines<ExperimentRecord>(statePath(projectRoot, FILES.experiments)),
    readJsonLines<DecisionRecord>(statePath(projectRoot, FILES.decisions)),
    readJsonLines<HandoffRecord>(statePath(projectRoot, FILES.handoffs)),
  ]);
  return {
    status,
    active_blockers: status.blockers.slice(0, 10),
    recent_evidence: evidence.slice(-10),
    open_assumptions: assumptions.filter((record) => record.status === "untested" || record.status === "testing").slice(-10),
    active_experiments: experiments.filter((record) => record.status === "planned" || record.status === "running").slice(-10),
    unresolved_handoffs: unresolvedHandoffs(projectRoot, handoffs).slice(-10),
    terminal_decisions: decisions.filter((record) => record.outcome === "stop" || record.outcome === "pivot").slice(-5),
    recent_decisions: decisions.slice(-5),
  };
}

export function artifactBasename(path: string): string {
  return basename(path);
}
