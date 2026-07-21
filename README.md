# Inner Company Stack

AI skills based on John Chisholm's book [*Unleash Your Inner Company*](https://amzn.to/4wyEiGF).

The book offers a practical way to find opportunities that fit who you are, discover real customer needs, build the smallest useful solution, and learn from evidence. Inner Company Stack turns that method into reusable skills for Codex and Claude Code.

<p align="center">
  <a href="https://amzn.to/4wyEiGF">
    <img src="assets/unleash-your-inner-company-cover.jpg" alt="Cover of Unleash Your Inner Company by John Chisholm" width="360">
  </a>
</p>

## How it can help you

- **Find your opportunity.** Map your passions and STARS—your Skills, Technologies, Assets and Accomplishments, Relationships and Reputation, and inner Strengths—then find unusual combinations that match real unmet needs.
- **Turn an idea into a company.** Research customers and alternatives, choose a narrow opportunity, define your advantage, and test the riskiest assumption with the smallest valuable solution.
- **Build, launch, and learn.** Plan and build the product, test it, reach customers, measure results, and decide whether to continue, narrow, redesign, pivot, or stop.

## Ways people can use it

### Discover an opportunity with STARS

Suppose you know food production, have developed recipes, can use a shared commercial kitchen, know several local chefs, and are unusually patient about refining flavors. Unleash maps those resources using STARS:

- **Skills:** recipe development and food production
- **Technologies:** fermentation and small-batch production methods
- **Assets and accomplishments:** tested recipes and access to a licensed kitchen
- **Relationships and reputation:** chefs who will give honest feedback
- **Inner Strengths:** patience, taste, and persistence through repeated trials

It then looks for unusual combinations. Recipe skill + kitchen access + chef relationships might reveal a testable opportunity: distinctive small-batch mustard for independent restaurants. That is only a hypothesis—the next step is to learn whether those restaurants have an important unmet need.

### Turn a rough idea into a real customer test

You can begin with nothing more than:

```text
$unleash I want to start a mustard company.
```

Instead of jumping to a logo or online store, Unleash helps identify who the customer is, what they use now, what is unsatisfactory, and what better outcome they want. It might turn the original idea into a test such as offering five chefs a paid trial of one product made for one specific use.

### Improve something you have already built

If you already have a product, Unleash can inspect the repository, compare the product with the customer evidence, narrow the requirements, improve the interface, implement and review the code, test the real behavior, prepare a launch, and measure whether customers actually use or pay for it.

## Questions Unleash may ask

These questions are inspired by the book's method. Unleash asks only the most useful one at a time:

- What kind of work keeps pulling you back, and what have you actually done in that field?
- What ability have you demonstrated repeatedly, and what result best proves it?
- Which technologies can you use beyond ordinary consumer use?
- What assets, accomplishments, relationships, reputation, or inner strengths can you genuinely use now?
- Where could two or three of your STARS give you unusual access, insight, trust, speed, or capability?
- Who experiences this problem, what do they do today, and what result are they trying to reach?
- What is the smallest real-world test that could prove your most important assumption wrong?

## Start

In Codex:

```text
$unleash
```

In Claude Code:

```text
/unleash
```

Then talk naturally:

```text
$unleash Hi, I want to work on a mustard company.
```

Unleash asks one useful question at a time, remembers the evidence and decisions, and automatically brings in the right specialist as the work changes. You stay in the same conversation; you do not need to learn or invoke the other skill names.

## Install

Requires [Bun](https://bun.sh/) 1.2 or newer.

From this repository:

```bash
./setup --host all
```

Or install for one host:

```bash
./setup --host codex
./setup --host claude
```

Then start a new Codex or Claude Code session.

Setup also adds a small managed routing block to `~/.codex/AGENTS.md` and
`~/.claude/CLAUDE.md`. It preserves your existing instructions and removes only its
own block on uninstall. This is what lets you say `help me find my stars` naturally
and get one question instead of a command lesson.

## What is included

- `$unleash`, the main conversational guide
- 32 focused skills for opportunity discovery, research, experiments, product, engineering, launch, sales, and decisions
- `icstack`, a local CLI that preserves evidence, assumptions, experiments, artifacts, and handoffs

For details, see [the method](docs/method.md) and [the architecture](docs/architecture.md).

## About

Inner Company Stack is an open-source implementation inspired by John Chisholm's *Unleash Your Inner Company*. 

MIT License.
