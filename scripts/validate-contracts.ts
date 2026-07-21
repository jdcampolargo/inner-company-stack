#!/usr/bin/env bun

import { readFile, readdir, stat } from "node:fs/promises";
import { join, relative, resolve } from "node:path";

interface Contract {
  skill: string;
  title: string;
  stage: string;
  decision_responsibility: string;
  artifact_template: string;
  required_headings: string[];
  handoff_targets: string[];
}

interface Registry {
  schema_version: number;
  specialists: Contract[];
}

async function exists(path: string): Promise<boolean> {
  try {
    return (await stat(path)).isFile();
  } catch {
    return false;
  }
}

function headingSection(markdown: string, title: string): string {
  const lines = markdown.split(/\r?\n/);
  const wanted = title.trim().toLowerCase();
  let start = -1;
  let level = 0;
  for (let index = 0; index < lines.length; index += 1) {
    const match = /^(#{1,6})\s+(.+?)\s*$/.exec(lines[index] ?? "");
    if (match?.[2]?.toLowerCase() === wanted) {
      start = index + 1;
      level = match[1]?.length ?? 0;
      break;
    }
  }
  if (start < 0) return "";
  let end = lines.length;
  for (let index = start; index < lines.length; index += 1) {
    const match = /^(#{1,6})\s+/.exec(lines[index] ?? "");
    if (match && (match[1]?.length ?? 7) <= level) {
      end = index;
      break;
    }
  }
  return lines.slice(start, end).join("\n");
}

interface MarkdownUnit {
  text: string;
  line: number;
  forcedRouting: boolean;
}

interface RouteMention {
  target: string;
  line: number;
  statement: string;
}

async function instructionMarkdownFiles(skillDirectory: string): Promise<string[]> {
  const files: string[] = [];
  async function visit(directory: string): Promise<void> {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      const path = join(directory, entry.name);
      if (entry.isDirectory()) await visit(path);
      else if (entry.isFile() && entry.name.endsWith(".md")) {
        const local = relative(skillDirectory, path);
        if (local === "SKILL.md" || local.startsWith("references/")) files.push(path);
      }
    }
  }
  await visit(skillDirectory);
  return files.sort((left, right) => left.localeCompare(right));
}

function routeTableRows(lines: string[]): Set<number> {
  const routed = new Set<number>();
  const routeHeader = /\b(?:failure\s+route|route\s+when|owner\s+or\s+route|next\s+owner|execution\s+owner|recipient|receiver|destination|handoff|required\s+next\s+move)\b/i;
  for (let index = 0; index + 1 < lines.length; index += 1) {
    const header = lines[index] ?? "";
    const separator = lines[index + 1] ?? "";
    if (!header.includes("|") || !routeHeader.test(header) || !/\|\s*:?-{3,}:?/.test(separator)) continue;
    for (let row = index + 2; row < lines.length && (lines[row] ?? "").includes("|"); row += 1) routed.add(row);
  }
  return routed;
}

function markdownUnits(markdown: string): MarkdownUnit[] {
  const lines = markdown.split(/\r?\n/);
  const routedTableRows = routeTableRows(lines);
  const units: MarkdownUnit[] = [];
  let current: MarkdownUnit | null = null;
  let routeSectionLevel: number | null = null;
  let routingList = false;

  const flush = (): void => {
    if (current?.text.trim()) units.push({ ...current, text: current.text.trim() });
    current = null;
  };

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index] ?? "";
    const heading = /^(#{1,6})\s+(.+?)\s*$/.exec(line);
    if (heading) {
      flush();
      const level = heading[1]?.length ?? 7;
      if (routeSectionLevel !== null && level <= routeSectionLevel) routeSectionLevel = null;
      if (/\b(?:handoff|hand-off|routing|return route)\b/i.test(heading[2] ?? "")) routeSectionLevel = level;
      routingList = false;
      continue;
    }
    if (!line.trim()) {
      flush();
      continue;
    }
    if (line.includes("|") && /^\s*\|/.test(line)) {
      flush();
      units.push({ text: line.trim(), line: index + 1, forcedRouting: routedTableRows.has(index) || routeSectionLevel !== null });
      continue;
    }

    const listItem = /^\s*(?:[-*+] |\d+[.)]\s+)/.test(line);
    if (listItem) flush();
    else if (routingList && current === null) routingList = false;

    const forcedRouting = (routeSectionLevel !== null && listItem) || routingList;
    if (!current) current = { text: line, line: index + 1, forcedRouting };
    else {
      current.text += ` ${line.trim()}`;
      current.forcedRouting ||= forcedRouting;
    }

    if (/\b(?:choose|select)\b[^.!?]{0,100}\b(?:handoff|recipient|receiver|next\s+(?:specialist|owner|skill))\b[^.!?]*:\s*$/i.test(line)
      || /\b(?:candidate|allowed|valid)\s+routes?\b[^.!?]*:\s*$/i.test(line)) {
      routingList = true;
    }
  }
  flush();
  return units;
}

function isNegatedRoute(statement: string): boolean {
  const route = statement.search(/\b(?:route|send|return|hand\s*off|handoff|forward|transfer|escalate|dispatch|proceed|pass|go|refer)\b/i);
  if (route < 0) return false;
  return /\b(?:do\s+not|don't|never|must\s+not|may\s+not|cannot|can't)\b[^.!?;]{0,120}$/i.test(statement.slice(0, route));
}

function isConductorReturn(statement: string, target: string): boolean {
  if (target !== "unleash" || !/\breturn\b/i.test(statement)) return false;
  return /\breturn\b[^.!?;]{0,180}\b(?:control|artifact|evidence|result|work product|conversation|session)\b[^.!?;]{0,180}\bto\s+`?\$?unleash`?/i.test(statement)
    || /\breturn\b[^.!?;]{0,180}\bto\s+`?\$?unleash`?[^.!?;]{0,180}\b(?:conductor|execute the receiver|continue the session)\b/i.test(statement)
    || /\breturn\b[^.!?;]{0,180}\bto\s+(?:the\s+)?conductor\b/i.test(statement);
}

function routeMentions(markdown: string): RouteMention[] {
  const mentions: RouteMention[] = [];
  const directive = /\b(?:route(?:s|d|ing)?|send(?:s|ing)?|return(?:s|ed|ing)?|hand(?:s|ed|ing)?\s+(?:it\s+)?(?:back\s+)?to|hand\s*off|handoff|forward(?:s|ed|ing)?|transfer(?:s|red|ring)?|escalate(?:s|d|ing)?|dispatch(?:es|ed|ing)?|proceed(?:s|ed|ing)?\s+to|pass(?:es|ed|ing)?\s+to|go(?:es|ing)?\s+(?:back\s+)?to|refer(?:s|red|ring)?\s+[^.!?;]{0,100}\s+to|choose\s+(?:exactly\s+)?one\s+(?:recipient|receiver|specialist|owner)|select\s+(?:exactly\s+)?one\s+(?:recipient|receiver|specialist|owner)|next\s+(?:recipient|receiver|specialist|owner|skill))\b/i;
  for (const unit of markdownUnits(markdown)) {
    const statements = unit.text.split(/(?<=[.!?;])\s+(?=[A-Z`$])/);
    for (const statement of statements) {
      if ((!unit.forcedRouting && !directive.test(statement)) || isNegatedRoute(statement)) continue;
      const targetMatches = [...statement.matchAll(/\$?\b(unleash(?:-[a-z0-9-]+)?)\b/g)];
      for (let index = 0; index < targetMatches.length; index += 1) {
        const match = targetMatches[index];
        if (!match) continue;
        const previous = targetMatches[index - 1];
        if (previous && match?.index !== undefined && previous.index !== undefined) {
          const previousEnd = previous.index + previous[0].length;
          const between = statement.slice(previousEnd, match.index);
          // "to A, then B" describes an indirect second hop. A fresh routing
          // verb after "then" makes B a direct route and therefore validates it.
          if (/\bthen\b/i.test(between) && !directive.test(between.replace(/^.*?\bthen\b/i, ""))) continue;
        }
        const target = match[1];
        if (target && !isConductorReturn(statement, target)) {
          mentions.push({ target, line: unit.line, statement: statement.replace(/\s+/g, " ").trim() });
        }
      }
    }
  }
  return mentions;
}

const root = resolve(import.meta.dir, "..");
const issues: string[] = [];
const registryPath = join(root, "references", "specialists.json");
let registry: Registry | null = null;
try {
  registry = JSON.parse(await readFile(registryPath, "utf8")) as Registry;
} catch (error) {
  issues.push(`references/specialists.json: ${error instanceof Error ? error.message : String(error)}`);
}

const packageJson = JSON.parse(await readFile(join(root, "package.json"), "utf8")) as { version: string };
for (const manifest of [join(root, ".codex-plugin", "plugin.json"), join(root, ".claude-plugin", "plugin.json")]) {
  try {
    const data = JSON.parse(await readFile(manifest, "utf8")) as { name?: string; version?: string };
    if (data.name !== "icstack") issues.push(`${manifest}: name must be icstack`);
    if (data.version !== packageJson.version) issues.push(`${manifest}: version differs from package.json`);
  } catch (error) {
    issues.push(`${manifest}: ${error instanceof Error ? error.message : String(error)}`);
  }
}
try {
  const marketplace = JSON.parse(await readFile(join(root, ".claude-plugin", "marketplace.json"), "utf8")) as {
    plugins?: Array<{ name?: string; version?: string }>;
  };
  const plugin = marketplace.plugins?.find((candidate) => candidate.name === "icstack");
  if (!plugin) issues.push(".claude-plugin/marketplace.json: icstack plugin entry is missing");
  else if (plugin.version !== packageJson.version) issues.push(".claude-plugin/marketplace.json: version differs from package.json");
} catch (error) {
  issues.push(`.claude-plugin/marketplace.json: ${error instanceof Error ? error.message : String(error)}`);
}

if (registry) {
  if (registry.schema_version !== 1) issues.push("specialist registry schema_version must be 1");
  const skillDirectories = new Set((await readdir(join(root, "skills"), { withFileTypes: true })).filter((entry) => entry.isDirectory()).map((entry) => entry.name));
  const contractSkills = new Set<string>();
  const responsibilities = new Set<string>();
  const templates = new Set<string>();
  for (const contract of registry.specialists) {
    if (contractSkills.has(contract.skill)) issues.push(`duplicate contract for ${contract.skill}`);
    contractSkills.add(contract.skill);
    if (!skillDirectories.has(contract.skill)) issues.push(`${contract.skill}: skill directory is missing`);
    if (!contract.decision_responsibility.trim()) issues.push(`${contract.skill}: decision responsibility is empty`);
    if (responsibilities.has(contract.decision_responsibility)) issues.push(`${contract.skill}: decision responsibility is not distinct`);
    responsibilities.add(contract.decision_responsibility);
    if (templates.has(contract.artifact_template)) issues.push(`${contract.skill}: artifact template is not uniquely owned`);
    templates.add(contract.artifact_template);
    const templatePath = join(root, "templates", "artifacts", contract.artifact_template);
    if (!(await exists(templatePath))) {
      issues.push(`${contract.skill}: template ${contract.artifact_template} is missing`);
    } else {
      const template = await readFile(templatePath, "utf8");
      for (const heading of contract.required_headings) {
        if (!template.includes(heading)) issues.push(`${contract.skill}: template is missing required heading ${heading}`);
      }
      const nextAction = headingSection(template, "Next action");
      if (!/owner/i.test(nextAction) || !/action/i.test(nextAction) || !/(completion condition|done when)/i.test(nextAction)) {
        issues.push(`${contract.skill}: template next action must name an owner, action, and completion condition`);
      }
      const handoff = headingSection(template, "Handoff");
      if (!/(exactly one|one registered|one next specialist|one receiver)/i.test(handoff)) {
        issues.push(`${contract.skill}: template handoff must require exactly one receiver`);
      }
      const skillMarkdownPath = join(root, "skills", contract.skill, "SKILL.md");
      if (await exists(skillMarkdownPath)) {
        const skillMarkdown = await readFile(skillMarkdownPath, "utf8");
        const recommendation = headingSection(template, "Recommendation");
        const declaredTokens = [...recommendation.matchAll(/`([^`]+)`/g)]
          .flatMap((match) => (match[1] ?? "").split(/\s*[|/]\s*/))
          .map((token) => token.trim())
          .filter((token) => /[A-Z]/.test(token) || ["continue", "narrow", "redesign", "run-another-experiment", "pivot", "stop"].includes(token));
        for (const token of declaredTokens) {
          if (!skillMarkdown.includes(token)) issues.push(`${contract.skill}: template recommendation invents undeclared status ${token}`);
        }
      }
      for (const placeholder of ["{{TITLE}}", "{{DATE}}", "{{ARTIFACT_ID}}", "{{PROJECT_ID}}"] ) {
        if (!template.includes(placeholder)) issues.push(`${contract.skill}: template is missing placeholder ${placeholder}`);
      }
      const unknownPlaceholders = [...template.matchAll(/\{\{([A-Z0-9_]+)\}\}/g)]
        .map((match) => match[1])
        .filter((name) => !["TITLE", "DATE", "ARTIFACT_ID", "PROJECT_ID", "SPECIALIST"].includes(name ?? ""));
      if (unknownPlaceholders.length > 0) issues.push(`${contract.skill}: template has unknown placeholders ${unknownPlaceholders.join(", ")}`);
    }
    if (contract.required_headings.length === 0) issues.push(`${contract.skill}: required_headings is empty`);
    if (contract.required_headings.some((heading) => !heading.trim())) issues.push(`${contract.skill}: required_headings contains an empty value`);
    if (new Set(contract.required_headings).size !== contract.required_headings.length) issues.push(`${contract.skill}: required_headings contains duplicates`);
    if (!contract.stage.trim()) issues.push(`${contract.skill}: stage is empty`);
    if (new Set(contract.handoff_targets).size !== contract.handoff_targets.length) issues.push(`${contract.skill}: handoff_targets contains duplicates`);
    for (const target of contract.handoff_targets) {
      if (!skillDirectories.has(target)) issues.push(`${contract.skill}: unknown handoff target ${target}`);
    }
    const skillDirectory = join(root, "skills", contract.skill);
    if (await exists(join(skillDirectory, "SKILL.md"))) {
      const firstUnregisteredRoute = new Map<string, { path: string; mention: RouteMention }>();
      for (const markdownPath of await instructionMarkdownFiles(skillDirectory)) {
        const markdown = await readFile(markdownPath, "utf8");
        for (const mention of routeMentions(markdown)) {
          if (mention.target === contract.skill || contract.handoff_targets.includes(mention.target)) continue;
          if (!firstUnregisteredRoute.has(mention.target)) firstUnregisteredRoute.set(mention.target, { path: markdownPath, mention });
        }
      }
      for (const [target, { path, mention }] of firstUnregisteredRoute) {
        const preview = mention.statement.length > 180 ? `${mention.statement.slice(0, 177)}...` : mention.statement;
        issues.push(`${contract.skill}: ${relative(root, path)}:${mention.line} routes to ${target}, but the registry forbids that route (${preview})`);
      }
    }
  }
  for (const directory of skillDirectories) {
    if (!contractSkills.has(directory)) issues.push(`${directory}: no specialist contract exists`);
  }
  const reachable = new Set<string>(["unleash"]);
  const queue = ["unleash"];
  while (queue.length > 0) {
    const skill = queue.shift();
    const contract = registry.specialists.find((candidate) => candidate.skill === skill);
    for (const target of contract?.handoff_targets ?? []) {
      if (!reachable.has(target)) {
        reachable.add(target);
        queue.push(target);
      }
    }
  }
  for (const skill of contractSkills) {
    if (!reachable.has(skill)) issues.push(`${skill}: not reachable from the unleash orchestrator`);
  }
}

if (issues.length > 0) {
  for (const issue of issues) console.error(issue);
  console.error(`\n${issues.length} contract validation issue(s).`);
  process.exit(1);
}

console.log("All contracts and manifests are valid.");
