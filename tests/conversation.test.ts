import { describe, expect, test } from "bun:test";
import { readFile, readdir } from "node:fs/promises";
import { resolve } from "node:path";

const packageRoot = resolve(import.meta.dir, "..");

async function source(path: string): Promise<string> {
  return readFile(resolve(packageRoot, path), "utf8");
}

describe("interactive skill contracts", () => {
  test("keeps the Unleash front door conversational until a decision boundary", async () => {
    const [skill, conversation, orchestration, metadata] = await Promise.all([
      source("skills/unleash/SKILL.md"),
      source("skills/unleash/references/conversation.md"),
      source("skills/unleash/references/orchestration.md"),
      source("skills/unleash/agents/openai.yaml"),
    ]);
    expect(skill).toContain("observation -> implication -> one question -> stop");
    expect(skill).toContain("Never answer a greeting with a status block");
    expect(skill).toContain("$HOME/.local/bin/icstack");
    expect(conversation).toContain("Mustard is a product category, not yet a company thesis");
    expect(conversation).toContain("call a tool, or emit a completion template before this first question");
    expect(skill).toContain("not send commentary, narrate preflight, read references, inspect files, or call");
    expect(skill).toContain("Do not read a reference, inspect state, call a");
    expect(skill).toContain("Do not precede that response with “I'm using,” “I'm opening,”");
    expect(conversation).toContain("When the user says `continue`");
    expect(skill).toContain("selected specialist's complete");
    expect(skill).toContain("`SKILL.md`");
    expect(skill).toContain("Never make the user invoke the receiving specialist");
    expect(orchestration).toContain("native Skill tool");
    expect(orchestration).toContain("icstack skill");
    expect(orchestration).toContain("return control to `$unleash`");
    expect(orchestration).toContain("Do not expose an intermediate handoff receipt");
    expect(metadata).toContain("one sharp question at a time");
    expect(metadata).toContain("run the right specialist automatically");
  });

  test("defaults a bare STARS session to the user and asks one evidenced question", async () => {
    const [skill, metadata] = await Promise.all([
      source("skills/unleash-stars/SKILL.md"),
      source("skills/unleash-stars/agents/openai.yaml"),
    ]);
    expect(skill).toContain("assume the inventory covers the user");
    expect(skill).toContain("What's one thing");
    expect(skill).toContain("you've done repeatedly that produced a result you can point to?");
    expect(skill).toContain("Waiting is an interactive turn, not `needs context`");
    expect(skill).toContain("before this preflight. After the first meaningful answer");
    expect(skill).toContain("Help me find my STARS");
    expect(skill).toContain("Never make the user type another");
    expect(skill).toContain("skill command to continue the company-building session");
    expect(metadata).toContain("one-question-at-a-time conversation");
    expect(skill).toContain("Proactively invoke this skill (do NOT answer directly)");
  });

  test("allows every specialist to be invoked naturally from ordinary language", async () => {
    const skillsRoot = resolve(packageRoot, "skills");
    const entries = (await readdir(skillsRoot, { withFileTypes: true }))
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name);
    expect(entries).toHaveLength(33);
    for (const skillName of entries) {
      const metadata = await source(`skills/${skillName}/agents/openai.yaml`);
      expect(metadata).toContain("allow_implicit_invocation: true");
      if (skillName !== "unleash") {
        expect(metadata).toMatch(/return (?:control )?to \$unleash/);
      }
    }
  });
});
