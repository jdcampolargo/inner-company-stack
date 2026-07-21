#!/usr/bin/env bun

import { readFile, readdir, stat } from "node:fs/promises";
import { dirname, join, normalize, relative, resolve } from "node:path";

interface Frontmatter {
  name: string;
  description: string;
}

interface Issue {
  skill: string;
  message: string;
}

function parseFrontmatter(text: string): Frontmatter {
  const match = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!match?.[1]) throw new Error("missing YAML frontmatter");
  const lines = match[1].split("\n");
  let name = "";
  let description = "";
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index] ?? "";
    if (line.startsWith("name:")) name = line.slice(5).trim().replace(/^['"]|['"]$/g, "");
    if (line.startsWith("description:")) {
      const inline = line.slice("description:".length).trim();
      if (inline && !["|", ">", "|-", ">-"].includes(inline)) {
        description = inline.replace(/^['"]|['"]$/g, "");
      } else {
        const chunks: string[] = [];
        while (index + 1 < lines.length && /^\s+/.test(lines[index + 1] ?? "")) {
          index += 1;
          chunks.push((lines[index] ?? "").trim());
        }
        description = chunks.join(" ");
      }
    }
  }
  if (!name || !description) throw new Error("frontmatter requires name and description");
  return { name, description };
}

function valueFromYaml(text: string, key: string): string | null {
  const match = text.match(new RegExp(`^\\s*${key}:\\s*["']?([^"'\\n]+)["']?\\s*$`, "m"));
  return match?.[1]?.trim() ?? null;
}

function headingSectionStartingWith(markdown: string, prefix: string): string {
  const lines = markdown.split(/\r?\n/);
  const wanted = prefix.trim().toLowerCase();
  let start = -1;
  let level = 0;
  for (let index = 0; index < lines.length; index += 1) {
    const match = /^(#{1,6})\s+(.+?)\s*$/.exec(lines[index] ?? "");
    if (match?.[2]?.toLowerCase().startsWith(wanted)) {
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

async function fileExists(path: string): Promise<boolean> {
  try {
    return (await stat(path)).isFile();
  } catch {
    return false;
  }
}

async function markdownFiles(directory: string): Promise<string[]> {
  const files: string[] = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await markdownFiles(path));
    else if (entry.isFile() && entry.name.endsWith(".md")) files.push(path);
  }
  return files.sort((left, right) => left.localeCompare(right));
}

function lineNumberAt(text: string, offset: number): number {
  return text.slice(0, offset).split("\n").length;
}

function isInsideFence(text: string, offset: number): boolean {
  return (text.slice(0, offset).match(/^\s*```/gm)?.length ?? 0) % 2 === 1;
}

function normalizedWindow(text: string, start: number, end: number, radius = 220): { before: string; after: string } {
  return {
    before: text.slice(Math.max(0, start - radius), start).replace(/\s+/g, " "),
    after: text.slice(end, Math.min(text.length, end + radius)).replace(/\s+/g, " "),
  };
}

/**
 * Permit a command name in an explicit guardrail, but not in a merely conditional
 * instruction such as "use X only when ...". Keeping the negator close to the
 * command avoids allowing an unrelated "do not" elsewhere in a long paragraph.
 */
function isExplicitlyProhibited(text: string, start: number, end: number): boolean {
  const { before, after } = normalizedWindow(text, start, end);
  const negativeBefore = /(?:\bdo\s+not|\bdon't|\bnever|\bmust\s+not|\bmay\s+not|\bcannot|\bcan't|\bforbidden\s+to)\b[^.!?;]{0,150}$/i.test(before);
  const exclusiveBefore = /\bonly\s+\$?unleash-decision\b[^.!?;]{0,100}\b(?:may|can|must|owns?|is permitted to)\b[^.!?;]{0,100}$/i.test(before);
  const negativeAfter = /^[^.!?;]{0,100}\b(?:must\s+not|may\s+not|cannot|can't|is\s+(?:forbidden|not permitted))\b/i.test(after);
  const reservedAfter = /^[^.!?;]{0,100}\b(?:is|remains)\s+(?:reserved\s+for|owned\s+by)\s+\$?unleash-decision\b/i.test(after);
  const delegatedAfter = /^[^.!?;]{0,80}\bonly\s+(?:when|after)\b[^.!?;]{0,120}\b(?:responsible\s+)?decision\s+owner\b/i.test(after);
  return negativeBefore || exclusiveBefore || negativeAfter || reservedAfter || delegatedAfter;
}

function isExecutableCommandMention(text: string, start: number, end: number): boolean {
  if (isInsideFence(text, start)) return true;
  const { before, after } = normalizedWindow(text, start, end, 260);
  const clauseStart = Math.max(before.lastIndexOf("."), before.lastIndexOf("!"), before.lastIndexOf("?"), before.lastIndexOf(";"));
  const clauseBefore = before.slice(clauseStart + 1).trimStart();
  const clauseAfter = after.split(/[.!?;]/, 1)[0] ?? "";
  const directive = /(?:^|[-*:]\s+|\b(?:then|and)\s+)(?:when\s+[^,]{1,100},\s*)?(?:run|call|use|invoke|execute|append|write|record|persist|register|precommit|start|complete|cancel|add)\b/i;
  const modalDirective = /\b(?:may|can|should|must|will)\s+(?:now\s+)?(?:run|call|use|invoke|execute|append|write|record|persist|register|precommit|start|complete|cancel|add)\b/i;
  const directObject = /\b(?:through|with|using|via)\s*$/i;
  const afterDirective = /^\s*(?:to\s+)?(?:run|call|use|invoke|execute|append|write|record|persist|register|precommit|start|complete|cancel|add)\b/i;
  return directive.test(clauseBefore)
    || modalDirective.test(clauseBefore)
    || directObject.test(clauseBefore)
    || afterDirective.test(clauseAfter);
}

function isDirectMutationClaim(text: string, start: number, end: number): boolean {
  if (isInsideFence(text, start)) return true;
  const { before, after } = normalizedWindow(text, start, end, 220);
  const clauseStart = Math.max(before.lastIndexOf("."), before.lastIndexOf("!"), before.lastIndexOf("?"), before.lastIndexOf(";"));
  const clauseBefore = before.slice(clauseStart + 1).trimStart();
  const clauseAfter = after.split(/[.!?;]/, 1)[0] ?? "";
  return /(?:^|[-*:]\s+|\b(?:then|and)\s+)(?:run|call|use|invoke|execute)\b/i.test(clauseBefore)
    || /\b(?:orchestrator|root|you|this\s+skill)\s+(?:may|can|should|must|will)\s+(?:run|call|use|invoke|execute|append|write|record|persist|register)\b/i.test(clauseBefore)
    || /^\s*(?:to\s+)?(?:run|call|use|invoke|execute)\b/i.test(clauseAfter);
}

function commandIssues(skill: string, path: string, text: string, packageRoot: string): Issue[] {
  const issues: Issue[] = [];
  const location = relative(packageRoot, path);

  if (skill !== "unleash-decision") {
    for (const match of text.matchAll(/\bicstack\s+decision\s+add\b/gi)) {
      const start = match.index ?? 0;
      const end = start + match[0].length;
      if (isExplicitlyProhibited(text, start, end) || !isExecutableCommandMention(text, start, end)) continue;
      issues.push({
        skill,
        message: `${location}:${lineNumberAt(text, start)} executable icstack decision add is reserved for unleash-decision`,
      });
    }
  }

  const experimentRoles: Record<string, ReadonlySet<string>> = {
    add: new Set(["unleash-experiment"]),
    start: new Set(["unleash-build", "unleash-interviews", "unleash-launch", "unleash-outreach", "unleash-qa"]),
    complete: new Set(["unleash-measure"]),
    cancel: new Set(["unleash-experiment", "unleash-measure"]),
  };
  for (const match of text.matchAll(/\bicstack\s+experiment\s+(add|start|complete|cancel)\b/gi)) {
    const start = match.index ?? 0;
    const end = start + match[0].length;
    const operation = match[1]?.toLowerCase() ?? "";
    if (experimentRoles[operation]?.has(skill)) continue;
    const executable = skill === "unleash"
      ? isDirectMutationClaim(text, start, end)
      : isExecutableCommandMention(text, start, end);
    if (isExplicitlyProhibited(text, start, end) || !executable) continue;
    issues.push({
      skill,
      message: `${location}:${lineNumberAt(text, start)} executable experiment ${operation} is outside this specialist's lifecycle authority`,
    });
  }
  return issues;
}

function hasConcreteHandoffCheck(text: string, skill: string): boolean {
  for (const match of text.matchAll(/\bicstack\s+handoff\s+check\b/gi)) {
    const start = match.index ?? 0;
    const next = text.slice(start, start + 1200);
    if (next.slice(match[0].length).search(/\bicstack\s+handoff\s+check\b/i) >= 0) {
      const second = next.slice(match[0].length).search(/\bicstack\s+handoff\s+check\b/i) + match[0].length;
      if (second > 0) {
        const firstCommand = next.slice(0, second);
        if (concreteHandoffCommand(firstCommand, skill)) return true;
        continue;
      }
    }
    if (concreteHandoffCommand(next, skill)) return true;
  }
  return false;
}

function concreteHandoffCommand(command: string, skill: string): boolean {
  if (!new RegExp(`--from\\s+${skill.replaceAll("-", "\\-")}\\b`, "i").test(command)) return false;
  const headings = /--headings(?:\s+|=)\s*(?:"([^"]+)"|'([^']+)'|([^\s`]+))/i.exec(command);
  const value = headings?.[1] ?? headings?.[2] ?? headings?.[3] ?? "";
  return value.includes(",") && !/[<>]/.test(value);
}

async function validate(): Promise<Issue[]> {
  const packageRoot = resolve(import.meta.dir, "..");
  const skillsRoot = join(packageRoot, "skills");
  const entries = (await readdir(skillsRoot, { withFileTypes: true })).filter((entry) => entry.isDirectory()).sort((a, b) => a.name.localeCompare(b.name));
  const issues: Issue[] = [];
  const names = new Set<string>();
  const requiredSections = [
    "decision responsibility",
    "inputs",
    "outputs",
    "authority boundaries",
    "stop condition",
    "handoff contract",
    "artifact",
  ];

  for (const entry of entries) {
    const skill = entry.name;
    const skillFile = join(skillsRoot, skill, "SKILL.md");
    if (!(await fileExists(skillFile))) {
      issues.push({ skill, message: "SKILL.md is missing" });
      continue;
    }
    const text = await readFile(skillFile, "utf8");
    let frontmatter: Frontmatter | null = null;
    try {
      frontmatter = parseFrontmatter(text);
    } catch (error) {
      issues.push({ skill, message: error instanceof Error ? error.message : String(error) });
    }
    if (frontmatter) {
      if (frontmatter.name !== skill) issues.push({ skill, message: `frontmatter name ${frontmatter.name} does not match directory` });
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(frontmatter.name) || frontmatter.name.length > 64) {
        issues.push({ skill, message: "name violates Agent Skills naming rules" });
      }
      if (frontmatter.description.length > 1024) issues.push({ skill, message: `description is ${frontmatter.description.length} characters; maximum is 1024` });
      if (names.has(frontmatter.name)) issues.push({ skill, message: "duplicate skill name" });
      names.add(frontmatter.name);
    }
    const lower = text.toLowerCase();
    if (lower.includes("todo") || lower.includes("[todo")) issues.push({ skill, message: "contains TODO placeholder" });
    if (text.split("\n").length > 500) issues.push({ skill, message: "SKILL.md exceeds 500 lines" });
    for (const section of requiredSections) {
      if (!new RegExp(`^#{2,4}\\s+${section.replaceAll(" ", "\\s+")}`, "im").test(text)) {
        issues.push({ skill, message: `missing required section: ${section}` });
      }
    }
    if (!/next action/i.test(text)) issues.push({ skill, message: "does not require a real next action" });
    if (skill !== "unleash") {
      if (!hasConcreteHandoffCheck(text, skill)) {
        issues.push({ skill, message: "must include an explicit icstack handoff check with matching --from and concrete comma-separated --headings acceptance criteria" });
      }
      const handoffContract = headingSectionStartingWith(text, "handoff contract");
      const singleReceiver = /\b(?:choose|select|send|route|hand(?:\s+off)?|return)\b[^.!?\n]{0,180}\b(?:exactly\s+one|one\s+(?:current\s+|next\s+)?(?:receiver|recipient|specialist|owner|handoff|route))\b/i;
      if (!singleReceiver.test(handoffContract)) {
        issues.push({ skill, message: "handoff contract must explicitly require exactly one current receiver" });
      }
    }
    if (/Anna.?s Archive|speak as John|in John Chisholm.?s voice/i.test(text)) {
      issues.push({ skill, message: "contains prohibited source-distribution or author-impersonation language" });
    }
    for (const match of text.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)) {
      const target = match[1]?.split("#")[0];
      if (!target || /^(https?:|mailto:)/.test(target)) continue;
      if (target.includes("..")) {
        issues.push({ skill, message: `reference escapes skill root: ${target}` });
        continue;
      }
      const path = normalize(join(dirname(skillFile), target));
      if (!(await fileExists(path))) issues.push({ skill, message: `broken local reference: ${target}` });
    }
    const openaiFile = join(skillsRoot, skill, "agents", "openai.yaml");
    if (!(await fileExists(openaiFile))) {
      issues.push({ skill, message: "agents/openai.yaml is missing" });
    } else {
      const openai = await readFile(openaiFile, "utf8");
      const short = valueFromYaml(openai, "short_description");
      const prompt = valueFromYaml(openai, "default_prompt");
      if (!short || short.length < 25 || short.length > 64) issues.push({ skill, message: "short_description must be 25-64 characters" });
      if (!prompt?.includes(`$${skill}`)) issues.push({ skill, message: `default_prompt must mention $${skill}` });
      if (!/^policy:\s*\n\s+allow_implicit_invocation:\s*true\s*$/m.test(openai)) {
        issues.push({ skill, message: "agents/openai.yaml must allow implicit invocation" });
      }
      if (skill !== "unleash" && !/return (?:control )?to \$unleash/i.test(prompt ?? "")) {
        issues.push({ skill, message: "default_prompt must return completed specialist work to $unleash" });
      }
    }

    for (const markdownPath of await markdownFiles(join(skillsRoot, skill))) {
      const markdown = markdownPath === skillFile ? text : await readFile(markdownPath, "utf8");
      issues.push(...commandIssues(skill, markdownPath, markdown, packageRoot));
    }
  }
  if (entries.length < 10) issues.push({ skill: "<suite>", message: `only ${entries.length} skills found` });
  return issues;
}

const issues = await validate();
if (issues.length > 0) {
  for (const issue of issues) console.error(`${issue.skill}: ${issue.message}`);
  console.error(`\n${issues.length} skill validation issue(s).`);
  process.exit(1);
}

console.log("All skills are valid.");
