export const SCHEMA_VERSION = 1 as const;

export const STAGES = [
  "orientation",
  "opportunity",
  "founder-fit",
  "research",
  "validation",
  "advantage",
  "solution",
  "experiment",
  "product",
  "build",
  "launch",
  "measure",
  "decision",
  "scale",
] as const;

export type Stage = (typeof STAGES)[number];

export const EVIDENCE_KINDS = [
  "observation",
  "customer-statement",
  "customer-behavior",
  "transaction",
  "market-source",
  "competitor-source",
  "experiment-result",
  "product-telemetry",
  "repository-fact",
  "artifact",
] as const;

export type EvidenceKind = (typeof EVIDENCE_KINDS)[number];
export type EvidenceStrength = "weak" | "moderate" | "strong";
export type AssumptionRisk = "low" | "medium" | "high";
export type AssumptionStatus = "untested" | "testing" | "validated" | "invalidated";
export type ExperimentStatus = "planned" | "running" | "completed" | "cancelled";

export const DECISION_OUTCOMES = [
  "continue",
  "narrow",
  "redesign",
  "run-another-experiment",
  "pivot",
  "stop",
] as const;

export type DecisionOutcome = (typeof DECISION_OUTCOMES)[number];

export interface VentureProject {
  schema_version: typeof SCHEMA_VERSION;
  project_id: string;
  name: string;
  created_at: string;
  updated_at: string;
  current_stage: Stage;
  thesis: string | null;
  target_customer: string | null;
}

export interface EvidenceRecord {
  schema_version: typeof SCHEMA_VERSION;
  id: string;
  kind: EvidenceKind;
  claim: string;
  source: string;
  captured_at: string;
  strength: EvidenceStrength;
  tags: string[];
  created_at: string;
}

export interface AssumptionRecord {
  schema_version: typeof SCHEMA_VERSION;
  id: string;
  statement: string;
  risk: AssumptionRisk;
  status: AssumptionStatus;
  proposed_test: string;
  evidence_ids: string[];
  created_at: string;
  updated_at: string;
}

export interface ExperimentRecord {
  schema_version: typeof SCHEMA_VERSION;
  id: string;
  name: string;
  hypothesis: string;
  metric: string;
  threshold: string;
  status: ExperimentStatus;
  deadline: string | null;
  result: string | null;
  evidence_ids: string[];
  created_at: string;
  updated_at: string;
}

export interface DecisionRecord {
  schema_version: typeof SCHEMA_VERSION;
  id: string;
  outcome: DecisionOutcome;
  rationale: string;
  evidence_ids: string[];
  assumption_ids: string[];
  next_action: string;
  decided_at: string;
}

export interface HandoffRecord {
  schema_version: typeof SCHEMA_VERSION;
  id: string;
  from: string;
  to: string;
  artifact: string;
  accepted: boolean;
  missing: string[];
  checked_at: string;
}

export interface VentureStatus {
  project: VentureProject;
  counts: {
    evidence: number;
    assumptions: number;
    experiments: number;
    decisions: number;
    artifacts: number;
  };
  blockers: string[];
  latest_decision: DecisionRecord | null;
  recommended_skill: string;
  next_action: string;
}

export interface ValidationIssue {
  file: string;
  line?: number;
  message: string;
}

export interface ValidationResult {
  valid: boolean;
  issues: ValidationIssue[];
}

export function isOneOf<T extends readonly string[]>(values: T, value: string): value is T[number] {
  return (values as readonly string[]).includes(value);
}
