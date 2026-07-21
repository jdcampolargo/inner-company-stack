import { afterEach, describe, expect, test } from "bun:test";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import {
  addAssumption,
  addDecision,
  addEvidence,
  addExperiment,
  createArtifact,
  getProject,
  initializeProject,
  recordHandoff,
  validateProject,
} from "../src/store.ts";

type JsonObject = Record<string, unknown>;
type JsonSchema = JsonObject & {
  additionalProperties?: boolean;
  allOf?: JsonObject[];
  properties?: Record<string, JsonObject>;
  required?: string[];
};

const packageRoot = resolve(import.meta.dir, "..");
const schemaDirectory = join(packageRoot, "schemas");
const temporaryDirectories: string[] = [];
const schemaNames = ["project", "evidence", "assumption", "experiment", "decision", "handoff", "specialist-registry"] as const;

async function loadSchema(name: (typeof schemaNames)[number]): Promise<JsonSchema> {
  return JSON.parse(await readFile(join(schemaDirectory, `${name}.schema.json`), "utf8")) as JsonSchema;
}

async function temporaryProject(): Promise<string> {
  const root = await mkdtemp(join(tmpdir(), "icstack-schema-"));
  temporaryDirectories.push(root);
  await initializeProject(root, "Schema contract fixture");
  return root;
}

afterEach(async () => {
  await Promise.all(temporaryDirectories.splice(0).map((path) => rm(path, { recursive: true, force: true })));
});

describe("published JSON Schemas", () => {
  test("close every persisted object and require every declared field", async () => {
    for (const name of schemaNames) {
      const schema = await loadSchema(name);
      expect(schema.additionalProperties, name).toBe(false);
      expect(new Set(schema.required), name).toEqual(new Set(Object.keys(schema.properties ?? {})));
    }

    const registry = await loadSchema("specialist-registry");
    const specialist = ((registry.properties?.specialists?.items ?? {}) as JsonSchema);
    expect(specialist.additionalProperties).toBe(false);
    expect(new Set(specialist.required)).toEqual(new Set(Object.keys(specialist.properties ?? {})));
  });

  test("matches the exact fields emitted by every runtime record writer", async () => {
    const root = await temporaryProject();
    const evidence = await addEvidence({ kind: "observation", claim: "A task was repeated.", source: "session-1" }, root);
    const assumption = await addAssumption({ statement: "The repetition is costly.", risk: "high", proposedTest: "Ask for prepayment." }, root);
    const experiment = await addExperiment({ name: "Offer test", hypothesis: "A buyer prepays.", metric: "Prepayments", threshold: ">=1" }, root);
    const decision = await addDecision({ outcome: "continue", rationale: "Observed behavior supports a test.", evidenceIds: [evidence.id], assumptionIds: [assumption.id], nextAction: "Run the offer test." }, root);
    const artifact = await createArtifact(packageRoot, "venture-decision", "Schema handoff", root);
    const handoff = await recordHandoff({ from: "unleash-decision", to: "unleash-scale", artifact, requiredHeadings: ["## Decision"] }, root);
    const records = {
      project: await getProject(root),
      evidence,
      assumption,
      experiment,
      decision,
      handoff,
    } as const;

    for (const [name, record] of Object.entries(records)) {
      const schema = await loadSchema(name as keyof typeof records);
      expect(new Set(Object.keys(record)), name).toEqual(new Set(schema.required));
    }

    const registrySchema = await loadSchema("specialist-registry");
    const registry = JSON.parse(await readFile(join(packageRoot, "references", "specialists.json"), "utf8")) as { specialists: JsonObject[] };
    const specialistSchema = registrySchema.properties?.specialists?.items as JsonSchema;
    for (const specialist of registry.specialists) {
      expect(new Set(Object.keys(specialist))).toEqual(new Set(specialistSchema.required));
    }
  });

  test("encodes terminal evidence, result, and handoff acceptance invariants", async () => {
    const experiment = await loadSchema("experiment");
    const completed = experiment.allOf?.find((branch) => ((branch.if as JsonSchema)?.properties?.status as JsonObject)?.const === "completed") as JsonObject;
    const cancelled = experiment.allOf?.find((branch) => ((branch.if as JsonSchema)?.properties?.status as JsonObject)?.const === "cancelled") as JsonObject;
    const completedProperties = (completed.then as JsonSchema).properties ?? {};
    const cancelledProperties = (cancelled.then as JsonSchema).properties ?? {};
    const completedResultPattern = new RegExp(completedProperties.result?.pattern as string);
    const cancelledResultPattern = new RegExp(cancelledProperties.result?.pattern as string);
    expect(completedResultPattern.test("   ")).toBe(false);
    expect(completedResultPattern.test("threshold passed")).toBe(true);
    expect(cancelledResultPattern.test("\t\n")).toBe(false);
    expect(cancelledResultPattern.test("recruitment access ended")).toBe(true);
    expect(completedProperties.evidence_ids?.minItems).toBe(1);

    const assumption = await loadSchema("assumption");
    const terminalAssumption = assumption.allOf?.[0] as JsonObject;
    expect((((terminalAssumption.then as JsonSchema).properties?.evidence_ids as JsonObject).minItems)).toBe(1);

    const handoff = await loadSchema("handoff");
    const acceptance = handoff.allOf?.[0] as JsonObject;
    expect((((acceptance.then as JsonSchema).properties?.missing as JsonObject).maxItems)).toBe(0);
    expect((((acceptance.else as JsonSchema).properties?.missing as JsonObject).minItems)).toBe(1);
  });

  test("uses complete record and specialist identifier patterns", async () => {
    const evidence = await loadSchema("evidence");
    const assumption = await loadSchema("assumption");
    const experiment = await loadSchema("experiment");
    const decision = await loadSchema("decision");
    const handoff = await loadSchema("handoff");
    const registry = await loadSchema("specialist-registry");
    const specialist = registry.properties?.specialists?.items as JsonSchema;

    expect(assumption.properties?.evidence_ids?.items).toEqual({ type: "string", pattern: "^ev_[a-f0-9]{12}$" });
    expect(experiment.properties?.evidence_ids?.items).toEqual({ type: "string", pattern: "^ev_[a-f0-9]{12}$" });
    expect(decision.properties?.evidence_ids?.items).toEqual({ type: "string", pattern: "^ev_[a-f0-9]{12}$" });
    expect(decision.properties?.assumption_ids?.items).toEqual({ type: "string", pattern: "^as_[a-f0-9]{12}$" });
    expect(evidence.properties?.id?.pattern).toBe("^ev_[a-f0-9]{12}$");

    const handoffPattern = handoff.properties?.from?.pattern as string;
    expect(handoff.properties?.to?.pattern).toBe(handoffPattern);
    expect(specialist.properties?.skill?.pattern).toBe(handoffPattern);
    expect((specialist.properties?.handoff_targets?.items as JsonObject).pattern).toBe(handoffPattern);
    const specialistId = new RegExp(handoffPattern);
    expect(specialistId.test("unleash")).toBe(true);
    expect(specialistId.test("unleash-star-opportunities")).toBe(true);
    expect(specialistId.test("$unleash-market")).toBe(false);
    expect(specialistId.test("unleash--market")).toBe(false);
  });

  test("runtime validation rejects schema-unsupported fields and malformed handoff contracts", async () => {
    const root = await temporaryProject();
    const projectPath = join(root, ".icstack", "project.json");
    const project = JSON.parse(await readFile(projectPath, "utf8")) as JsonObject;
    await writeFile(projectPath, `${JSON.stringify({ ...project, unsupported: true }, null, 2)}\n`);

    const artifact = await createArtifact(packageRoot, "venture-decision", "Malformed handoff", root);
    const handoff = await recordHandoff({ from: "unleash-decision", to: "unleash-scale", artifact, requiredHeadings: ["## Decision"] }, root);
    await writeFile(join(root, ".icstack", "handoffs.jsonl"), `${JSON.stringify({
      ...handoff,
      from: "$unleash-decision",
      accepted: false,
      missing: [],
      unsupported: true,
    })}\n`);

    const result = await validateProject(root);
    expect(result.valid).toBe(false);
    expect(result.issues.some((issue) => issue.message.includes("Unsupported field(s): unsupported"))).toBe(true);
    expect(result.issues.some((issue) => issue.message.includes("from must be an unleash specialist identifier"))).toBe(true);
    expect(result.issues.some((issue) => issue.message.includes("rejected handoff must identify"))).toBe(true);
  });
});
