import { afterEach, describe, expect, setSystemTime, test } from "bun:test";
import { mkdir, mkdtemp, readFile, rename, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import {
  addAssumption,
  addDecision,
  addEvidence,
  addExperiment,
  createArtifact,
  getStatus,
  initializeProject,
  readContext,
  recordHandoff,
  updateAssumption,
  updateExperiment,
  validateProject,
} from "../src/store.ts";

const temporaryDirectories: string[] = [];
const packageRoot = resolve(import.meta.dir, "..");

async function temporaryProject(): Promise<string> {
  const root = await mkdtemp(join(tmpdir(), "icstack-store-"));
  temporaryDirectories.push(root);
  await initializeProject(root, "Dispatch exception service");
  return root;
}

afterEach(async () => {
  setSystemTime();
  await Promise.all(temporaryDirectories.splice(0).map((path) => rm(path, { recursive: true, force: true })));
});

describe("venture store", () => {
  test("preserves a typed evidence-to-decision chain", async () => {
    const root = await temporaryProject();
    const evidence = await addEvidence({
      kind: "customer-behavior",
      claim: "A dispatcher copied the same exception into three systems.",
      source: "observation-2026-07-21.md#session-1",
      strength: "strong",
      tags: ["dispatcher", "status-quo"],
    }, root);
    const assumption = await addAssumption({
      statement: "Dispatchers will pay to remove duplicate exception entry.",
      risk: "high",
      proposedTest: "Offer a paid one-week concierge pilot to five dispatchers.",
    }, root);
    await updateAssumption(assumption.id, "validated", [evidence.id], root);
    const experiment = await addExperiment({
      name: "Paid concierge pilot",
      hypothesis: "At least two of five dispatchers prepay $100.",
      metric: "Prepaid pilots",
      threshold: ">=2 of 5",
    }, root);
    await updateExperiment(experiment.id, { status: "running" }, root);
    await updateExperiment(experiment.id, {
      status: "completed",
      result: "Two of five prepaid.",
      evidenceIds: [evidence.id],
    }, root);
    const decision = await addDecision({
      outcome: "continue",
      rationale: "The precommitted payment threshold passed.",
      evidenceIds: [evidence.id],
      assumptionIds: [assumption.id],
      nextAction: "Observe both paid pilots without guiding the dispatcher.",
    }, root);

    const status = await getStatus(root);
    expect(status.counts).toEqual({ evidence: 1, assumptions: 1, experiments: 1, decisions: 1, artifacts: 0 });
    expect(status.latest_decision?.id).toBe(decision.id);
    expect((await validateProject(root)).valid).toBe(true);
  });

  test("rejects conclusions that cite nonexistent evidence", async () => {
    const root = await temporaryProject();
    const assumption = await addAssumption({
      statement: "A buyer exists.",
      risk: "high",
      proposedTest: "Ask for payment.",
    }, root);
    await expect(updateAssumption(assumption.id, "validated", ["ev_missing"], root)).rejects.toThrow("Unknown evidence");
    await expect(addDecision({
      outcome: "continue",
      rationale: "Because we hope so.",
      evidenceIds: ["ev_missing"],
      nextAction: "Build it.",
    }, root)).rejects.toThrow("Unknown evidence");
  });

  test("requires evidence and a result before completing an experiment", async () => {
    const root = await temporaryProject();
    const experiment = await addExperiment({
      name: "Fake door",
      hypothesis: "A buyer clicks",
      metric: "Qualified clicks",
      threshold: "10",
    }, root);
    await updateExperiment(experiment.id, { status: "running" }, root);
    await expect(updateExperiment(experiment.id, { status: "completed" }, root)).rejects.toThrow("requires a result");
  });

  test("preserves assumption evidence when a status-only update omits evidence", async () => {
    const root = await temporaryProject();
    const evidence = await addEvidence({
      kind: "customer-behavior",
      claim: "A buyer prepaid for the pilot.",
      source: "payments/pilot-1",
    }, root);
    const assumption = await addAssumption({
      statement: "A qualified buyer will prepay.",
      risk: "high",
      proposedTest: "Ask for prepayment.",
    }, root);
    await updateAssumption(assumption.id, "validated", [evidence.id], root);
    const updated = await updateAssumption(assumption.id, "testing", undefined, root);
    expect(updated.evidence_ids).toEqual([evidence.id]);
  });

  test("enforces forward-only experiment lifecycle transitions", async () => {
    const root = await temporaryProject();
    const experiment = await addExperiment({
      name: "Price test",
      hypothesis: "A buyer prepays.",
      metric: "Prepayments",
      threshold: ">=1",
    }, root);
    await expect(updateExperiment(experiment.id, { status: "completed", result: "One prepaid." }, root))
      .rejects.toThrow("planned -> completed");
    await expect(updateExperiment(experiment.id, { status: "cancelled" }, root))
      .rejects.toThrow("requires a reason");
    await updateExperiment(experiment.id, { status: "cancelled", result: "Recruitment access ended." }, root);
    await expect(updateExperiment(experiment.id, { status: "running" }, root))
      .rejects.toThrow("cancelled -> running");
  });

  test("renders a unique registered artifact with complete metadata", async () => {
    const root = await temporaryProject();
    const first = await createArtifact(packageRoot, "unleash-decision", "Pilot decision", root);
    const second = await createArtifact(packageRoot, "venture-decision", "Follow-up decision", root);
    expect(first).not.toBe(second);
    const text = await readFile(first, "utf8");
    expect(text).toContain("owner: unleash-decision");
    expect(text).toContain("# Pilot decision");
    expect(text).not.toMatch(/\{\{[A-Z0-9_]+\}\}/);
  });

  test("rejects handoff artifacts outside the project artifact directory", async () => {
    const root = await temporaryProject();
    await expect(recordHandoff({
      from: "unleash-decision",
      to: "unleash-scale",
      artifact: "README.md",
      requiredHeadings: [],
    }, root)).rejects.toThrow("must be inside");
  });

  test("rejects ambiguous dates at the mutation boundary", async () => {
    const root = await temporaryProject();
    await expect(addEvidence({
      kind: "observation",
      claim: "A customer retried the task.",
      source: "session-1",
      capturedAt: "yesterday",
    }, root)).rejects.toThrow("ISO-8601 date-time");
    await expect(addExperiment({
      name: "Offer test",
      hypothesis: "A buyer accepts",
      metric: "Accepted offers",
      threshold: ">= 1",
      deadline: "next Friday",
    }, root)).rejects.toThrow("ISO-8601 date");
    await expect(addEvidence({
      kind: "observation",
      claim: "An impossible date must fail.",
      source: "session-2",
      capturedAt: "2024-02-30T00:00:00Z",
    }, root)).rejects.toThrow("ISO-8601 date-time");
  });

  test("keeps a date-only experiment deadline live through the local calendar day", async () => {
    setSystemTime(new Date(2026, 6, 21, 12, 0, 0));
    const root = await temporaryProject();
    await addExperiment({
      name: "Calendar-day offer",
      hypothesis: "A buyer responds before the day ends.",
      metric: "Qualified responses",
      threshold: ">=1",
      deadline: "2026-07-21",
    }, root);

    expect((await getStatus(root)).blockers).not.toContain("1 experiment(s) are past their deadline.");
    setSystemTime(new Date(2026, 6, 22, 0, 0, 0, 1));
    expect((await getStatus(root)).blockers).toContain("1 experiment(s) are past their deadline.");
  });

  test("routes a terminal decision ahead of blockers and the stage default", async () => {
    const root = await temporaryProject();
    const evidence = await addEvidence({
      kind: "experiment-result",
      claim: "The stop threshold was crossed.",
      source: "experiments/stop-rule",
      strength: "strong",
    }, root);
    await addAssumption({
      statement: "A different channel might work.",
      risk: "high",
      proposedTest: "Do not test unless the stop decision is superseded.",
    }, root);
    await addDecision({
      outcome: "stop",
      rationale: "The precommitted stop rule was crossed.",
      evidenceIds: [evidence.id],
      nextAction: "Archive the learning and close outstanding obligations.",
    }, root);

    const status = await getStatus(root);
    expect(status.recommended_skill).toBe("$unleash-context");
    expect(status.next_action).toContain("Archive the learning");
    expect(status.blockers).toContain("1 high-risk assumption(s) remain untested.");
  });

  test("routes active blockers and latest nonterminal decisions before the stage default", async () => {
    const blockedRoot = await temporaryProject();
    await addAssumption({
      statement: "A buyer will change behavior.",
      risk: "high",
      proposedTest: "Ask for a costly commitment.",
    }, blockedRoot);
    expect((await getStatus(blockedRoot)).recommended_skill).toBe("$unleash-experiment");

    const decidedRoot = await temporaryProject();
    const evidence = await addEvidence({
      kind: "observation",
      claim: "The current mechanism failed while the need persisted.",
      source: "sessions/redesign-1",
    }, decidedRoot);
    await addDecision({
      outcome: "redesign",
      rationale: "The need remains supported but the mechanism failed.",
      evidenceIds: [evidence.id],
      nextAction: "Specify a manual-first replacement flow.",
    }, decidedRoot);
    const decided = await getStatus(decidedRoot);
    expect(decided.recommended_skill).toBe("$unleash-prd");
    expect(decided.next_action).toContain("manual-first replacement flow");
  });

  test("turns every strategic decision outcome into an actionable route", async () => {
    const routes = [
      ["continue", "$unleash"],
      ["narrow", "$unleash-wedge"],
      ["redesign", "$unleash-prd"],
      ["run-another-experiment", "$unleash-experiment"],
      ["pivot", "$unleash-needs"],
      ["stop", "$unleash-context"],
    ] as const;
    for (const [outcome, expectedSkill] of routes) {
      const root = await temporaryProject();
      const evidence = await addEvidence({
        kind: "experiment-result",
        claim: `Evidence for ${outcome}.`,
        source: `decisions/${outcome}`,
      }, root);
      await addDecision({
        outcome,
        rationale: `The evidence supports ${outcome}.`,
        evidenceIds: [evidence.id],
        nextAction: `Execute ${outcome} action.`,
      }, root);
      const status = await getStatus(root);
      expect(status.recommended_skill).toBe(expectedSkill);
      expect(status.next_action).toContain(`Execute ${outcome} action.`);
    }
  });

  test("routes an unresolved handoff back to its sender until a later check accepts it", async () => {
    const root = await temporaryProject();
    const artifact = await createArtifact(packageRoot, "venture-decision", "Repairable handoff", root);
    await recordHandoff({
      from: "unleash-decision",
      to: "unleash-scale",
      artifact,
      requiredHeadings: ["## Receiver-ready result"],
    }, root);
    const blocked = await getStatus(root);
    expect(blocked.recommended_skill).toBe("$unleash-decision");
    expect(blocked.next_action).toContain("Receiver-ready result");
    expect(blocked.blockers).toContain("1 handoff(s) remain unresolved.");

    await writeFile(artifact, "## Receiver-ready result\n\nReady.\n");
    await recordHandoff({
      from: "unleash-decision",
      to: "unleash-scale",
      artifact,
      requiredHeadings: ["## Receiver-ready result"],
    }, root);
    const resolved = await getStatus(root);
    expect(resolved.blockers).not.toContain("1 handoff(s) remain unresolved.");
    expect(resolved.recommended_skill).toBe("$unleash");
  });

  test("bounds context while retaining blockers, unresolved handoffs, and terminal decisions", async () => {
    const root = await temporaryProject();
    for (let index = 0; index < 12; index += 1) {
      await addAssumption({
        statement: `Open assumption ${index}`,
        risk: "high",
        proposedTest: `Test ${index}`,
      }, root);
    }
    const artifact = await createArtifact(packageRoot, "venture-decision", "Context handoffs", root);
    for (let index = 0; index < 12; index += 1) {
      await recordHandoff({
        from: "unleash-decision",
        to: `unleash-receiver-${index}`,
        artifact,
        requiredHeadings: [`## Missing ${index}`],
      }, root);
    }
    const evidence = await addEvidence({
      kind: "experiment-result",
      claim: "A terminal threshold was crossed.",
      source: "experiment/terminal",
    }, root);
    await addDecision({
      outcome: "stop",
      rationale: "The stop threshold was crossed.",
      evidenceIds: [evidence.id],
      nextAction: "Preserve the evidence.",
    }, root);

    const context = await readContext(root) as {
      active_blockers: string[];
      open_assumptions: unknown[];
      unresolved_handoffs: unknown[];
      terminal_decisions: unknown[];
    };
    expect(context.active_blockers.length).toBeGreaterThan(0);
    expect(context.open_assumptions).toHaveLength(10);
    expect(context.unresolved_handoffs).toHaveLength(10);
    expect(context.terminal_decisions).toHaveLength(1);
  });

  test("rejects a symlinked project state root before reading or mutating its target", async () => {
    const victim = await temporaryProject();
    const attacker = await mkdtemp(join(tmpdir(), "icstack-attacker-"));
    temporaryDirectories.push(attacker);
    await symlink(join(victim, ".icstack"), join(attacker, ".icstack"));
    const victimLedger = join(victim, ".icstack", "evidence.jsonl");
    const before = await readFile(victimLedger, "utf8");

    await expect(addEvidence({
      kind: "observation",
      claim: "This must not reach the victim.",
      source: "attacker",
    }, attacker)).rejects.toThrow("state directory");
    await expect(getStatus(attacker)).rejects.toThrow("state directory");
    await expect(createArtifact(packageRoot, "venture-decision", "Unsafe artifact", attacker)).rejects.toThrow("state directory");
    expect(await readFile(victimLedger, "utf8")).toBe(before);
  });

  test("requires actual heading lines rather than prose mentions", async () => {
    const root = await temporaryProject();
    const artifact = await createArtifact(packageRoot, "venture-decision", "Heading check", root);
    await writeFile(artifact, "This prose mentions ## Decision but has no heading.\n");
    const handoff = await recordHandoff({
      from: "unleash-decision",
      to: "unleash-scale",
      artifact,
      requiredHeadings: ["## Decision"],
    }, root);
    expect(handoff.accepted).toBe(false);
    expect(handoff.missing).toContain("## Decision");
  });

  test("keeps handoff records valid when a project directory moves", async () => {
    const root = await temporaryProject();
    const artifact = await createArtifact(packageRoot, "venture-decision", "Portable handoff", root);
    const handoff = await recordHandoff({
      from: "unleash-decision",
      to: "unleash-scale",
      artifact,
      requiredHeadings: ["## Decision"],
    }, root);
    expect(handoff.artifact.startsWith(".icstack/")).toBe(true);
    const moved = `${root}-moved`;
    await rename(root, moved);
    temporaryDirectories.splice(temporaryDirectories.indexOf(root), 1, moved);
    expect((await validateProject(moved)).valid).toBe(true);
  });

  test("resolves legacy absolute handoff paths after a project move", async () => {
    const root = await temporaryProject();
    const artifact = await createArtifact(packageRoot, "venture-decision", "Legacy handoff", root);
    const handoff = await recordHandoff({
      from: "unleash-decision",
      to: "unleash-scale",
      artifact,
      requiredHeadings: ["## Decision"],
    }, root);
    await writeFile(join(root, ".icstack", "handoffs.jsonl"), `${JSON.stringify({ ...handoff, artifact })}\n`);
    const moved = `${root}-legacy-moved`;
    await rename(root, moved);
    temporaryDirectories.splice(temporaryDirectories.indexOf(root), 1, moved);
    expect((await validateProject(moved)).valid).toBe(true);
  });

  test("lets a relative accepted recheck resolve a moved legacy absolute handoff", async () => {
    const root = await temporaryProject();
    const artifact = await createArtifact(packageRoot, "venture-decision", "Legacy rejected handoff", root);
    const rejected = await recordHandoff({
      from: "unleash-decision",
      to: "unleash-scale",
      artifact,
      requiredHeadings: ["## Receiver acceptance"],
    }, root);
    expect(rejected.accepted).toBe(false);
    await writeFile(join(root, ".icstack", "handoffs.jsonl"), `${JSON.stringify({ ...rejected, artifact })}\n`);

    const moved = `${root}-legacy-recheck-moved`;
    await rename(root, moved);
    temporaryDirectories.splice(temporaryDirectories.indexOf(root), 1, moved);
    const movedArtifact = join(moved, ".icstack", "artifacts", artifact.split("/").at(-1) ?? "missing.md");
    await writeFile(movedArtifact, "## Receiver acceptance\n\nReady.\n");
    const accepted = await recordHandoff({
      from: "unleash-decision",
      to: "unleash-scale",
      artifact: movedArtifact,
      requiredHeadings: ["## Receiver acceptance"],
    }, moved);
    expect(accepted.accepted).toBe(true);

    const status = await getStatus(moved);
    expect(status.blockers).not.toContain("1 handoff(s) remain unresolved.");
  });

  test("validation rejects handoff artifact symlink escapes", async () => {
    const root = await temporaryProject();
    const artifact = await createArtifact(packageRoot, "venture-decision", "Symlink check", root);
    await recordHandoff({
      from: "unleash-decision",
      to: "unleash-scale",
      artifact,
      requiredHeadings: ["## Decision"],
    }, root);
    const external = join(root, "external.md");
    await writeFile(external, "## Decision\n");
    await rm(artifact);
    await symlink(external, artifact);
    const result = await validateProject(root);
    expect(result.valid).toBe(false);
    expect(result.issues.some((issue) => issue.message.includes("resolves to an artifact outside"))).toBe(true);
  });

  test("validation reports malformed ledger paths without throwing", async () => {
    const root = await temporaryProject();
    const ledger = join(root, ".icstack", "evidence.jsonl");
    await rm(ledger);
    await mkdir(ledger);
    const result = await validateProject(root);
    expect(result.valid).toBe(false);
    expect(result.issues.some((issue) => issue.message.includes("regular file"))).toBe(true);
  });

  test("validation mirrors terminal experiment invariants", async () => {
    const root = await temporaryProject();
    const experiment = await addExperiment({
      name: "Terminal corruption",
      hypothesis: "A result exists.",
      metric: "Results",
      threshold: ">=1",
    }, root);
    await writeFile(join(root, ".icstack", "experiments.jsonl"), `${JSON.stringify({
      ...experiment,
      status: "cancelled",
      result: "   ",
    })}\n`);
    const result = await validateProject(root);
    expect(result.valid).toBe(false);
    expect(result.issues.some((issue) => issue.message.includes("cancelled experiments require"))).toBe(true);

    await writeFile(join(root, ".icstack", "experiments.jsonl"), `${JSON.stringify({
      ...experiment,
      status: "completed",
      result: "   ",
      evidence_ids: [],
    })}\n`);
    const completed = await validateProject(root);
    expect(completed.valid).toBe(false);
    expect(completed.issues.some((issue) => issue.message.includes("completed experiments require"))).toBe(true);
    expect(completed.issues.some((issue) => issue.message.includes("completed without a result and evidence"))).toBe(true);
  });

  test("validation rejects ISO-shaped timestamps with impossible calendar dates", async () => {
    const root = await temporaryProject();
    const evidence = await addEvidence({
      kind: "observation",
      claim: "A valid record before corruption.",
      source: "session/calendar",
    }, root);
    await writeFile(join(root, ".icstack", "evidence.jsonl"), `${JSON.stringify({
      ...evidence,
      captured_at: "2024-02-30T00:00:00Z",
    })}\n`);
    const result = await validateProject(root);
    expect(result.valid).toBe(false);
    expect(result.issues.some((issue) => issue.message === "captured_at must be an ISO-8601 date-time.")).toBe(true);
  });

  test("finds malformed typed records during project validation", async () => {
    const root = await temporaryProject();
    await writeFile(join(root, ".icstack", "evidence.jsonl"), `${JSON.stringify({
      schema_version: 1,
      id: "not-evidence",
      kind: "opinion",
      claim: "A claim",
      source: "source",
      captured_at: "not-a-date",
      strength: "absolute",
      tags: ["duplicate", "duplicate"],
      created_at: "not-a-date",
    })}\n`);
    const result = await validateProject(root);
    expect(result.valid).toBe(false);
    expect(result.issues.some((issue) => issue.message.includes("ev_ identifier"))).toBe(true);
    expect(result.issues.some((issue) => issue.message.includes("kind must be one of"))).toBe(true);
    expect(result.issues.some((issue) => issue.message.includes("must not contain duplicates"))).toBe(true);
  });

  test("archives complete prior state before a forced reinitialization", async () => {
    const root = await temporaryProject();
    await addEvidence({
      kind: "observation",
      claim: "A prior observation",
      source: "notes.md#prior",
    }, root);
    const artifact = await createArtifact(packageRoot, "unleash-run", "Prior run", root);
    const result = await initializeProject(root, "New venture", true);
    expect(result.backup_path).not.toBeNull();
    expect(await readFile(join(result.backup_path ?? "", "evidence.jsonl"), "utf8")).toContain("A prior observation");
    expect(await readFile(join(result.backup_path ?? "", "artifacts", artifact.split("/").at(-1) ?? ""), "utf8")).toContain("Prior run");
    const status = await getStatus(root);
    expect(status.project.name).toBe("New venture");
    expect(status.counts).toEqual({ evidence: 0, assumptions: 0, experiments: 0, decisions: 0, artifacts: 0 });
  });

  test("validates a forced project name before archiving active state", async () => {
    const root = await temporaryProject();
    await addEvidence({
      kind: "observation",
      claim: "The active project must remain recoverable.",
      source: "notes.md#active",
    }, root);
    await expect(initializeProject(root, "   ", true)).rejects.toThrow("Project name cannot be empty");
    expect(await readFile(join(root, ".icstack", "evidence.jsonl"), "utf8")).toContain("active project");
    expect((await getStatus(root)).project.name).toBe("Dispatch exception service");
  });
});
