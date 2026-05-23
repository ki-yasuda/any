# Project Instructions

## Language

- Internal reasoning / thinking: English
- Communication with user: 日本語 (Japanese)

## Repository Overview

This repository (`ki-yasuda/any`) is a Claude Code configuration and workflow foundation. It is not a software product — it exists to define the AI development workflow, constraints, agents, skills, and rules used across projects built on top of it.

### Repository Structure

```
any/
├── CLAUDE.md                          # This file — primary AI instructions
├── README.md                          # Minimal project README
├── docs/
│   └── index.md                       # Design document ledger (all docs registered here)
└── .claude/
    ├── settings.json                  # Permissions, hooks, and environment config
    ├── agents/                        # Custom subagent definitions
    │   ├── planner.md                 # Deep planning for complex tasks
    │   ├── researcher.md              # Best-practice research
    │   ├── designer.md                # UI/UX wireframes and flows
    │   ├── reviewer.md                # Code review for correctness/security
    │   └── debugger.md                # Systematic root-cause debugging
    ├── skills/                        # Reusable workflow skills (user-invocable)
    │   ├── tdd-cycle/SKILL.md         # RED-GREEN-REFACTOR TDD cycle
    │   ├── self-review/SKILL.md       # Self-review before presenting
    │   └── project-init/SKILL.md      # New project/feature initialization
    └── rules/                         # Mandatory development rules
        ├── superpowers.md             # Superpowers mode protocol
        ├── development.md             # Spec-driven development workflow
        ├── tdd.md                     # TDD rules
        ├── verification.md            # Verification and debugging protocol
        ├── planning.md                # Plan structure requirements
        └── file-indexing.md           # Design doc naming and indexing rules
```

## Default Mode: Superpowers

This project runs in **Superpowers mode** by default. See `.claude/rules/superpowers.md` for the full protocol.

### What Superpowers Mode Enforces

1. **Deep analysis before coding** — Research, plan, and spec BEFORE writing any code. Use the `planner` and `researcher` agents for complex tasks.
2. **Test-Driven Development** — Write failing tests first, implement minimum code, refactor. Never skip tests. See `.claude/rules/tdd.md`.
3. **Systematic debugging** — When something breaks, follow the reproduce-isolate-analyze-fix protocol. Use the `debugger` agent. See `.claude/rules/verification.md`.
4. **Verification at every step** — Run tests after every change. Never claim "it works" without proof. All tests must pass before presenting results.
5. **Self-review before presenting** — Use the `self-review` skill before showing any code to the user.

### Available Agents

| Agent | Purpose | When to Use |
|-------|---------|-------------|
| `planner` | Deep task analysis and planning | Complex or multi-file tasks |
| `researcher` | Best practices and library research | Start of any new feature |
| `designer` | UI/UX design and wireframes | User-facing features |
| `reviewer` | Code review for correctness/security | Before presenting code |
| `debugger` | Systematic root cause analysis | When tests fail or bugs appear |

### Available Skills

| Skill | Purpose | Invocation |
|-------|---------|------------|
| `tdd-cycle` | Execute RED-GREEN-REFACTOR | `/tdd-cycle [description]` |
| `self-review` | Review changes before presenting | `/self-review [description]` |
| `project-init` | Initialize new project/feature | `/project-init [name]` |

## Development Methodology: Specification-Driven Development + TDD

1. **Clarify requirements** — Ask questions before coding. Never assume.
2. **Write specs first** — Define behavior, inputs, outputs, and edge cases before implementation.
3. **UI/UX design before code** — Design screens, flows, and interactions first. Get user approval.
4. **Write tests first** — Tests define the contract. Implementation follows tests.
5. **Implement against specs** — Code must satisfy the written specification, nothing more.
6. **Verify everything** — Run tests, lint, typecheck. Prove it works.
7. **Self-review before presenting** — Review your own output for correctness, style, and completeness. Fix issues silently.

## Planning Rules

Every plan MUST include:
- Loading or creating relevant **agents** (subagents) for parallel execution
- Loading or creating relevant **skills** for reusable workflows
- Explicit parallelization strategy — identify independent tasks and run them concurrently
- Research phase using web search for latest best practices relevant to the task

## Project Start Checklist

When starting a new project or major feature:
1. Research latest best practices and frameworks via web search
2. Review and update Claude Code configuration (skills, agents, hooks) based on latest docs
3. Design UI/UX first — wireframes, user flows, component hierarchy
4. Write specifications before any implementation
5. Set up testing strategy and framework
6. Write tests before implementation

## Commands

- See `package.json` or project-specific config for build/test/lint commands
- Always discover commands before assuming them

## Code Style

- Follow existing project conventions
- Prefer simple, readable code over clever abstractions
- No premature optimization

## Permissions & Hooks (`.claude/settings.json`)

### Allowed Operations (no prompt required)
- File tools: `Read`, `Glob`, `Grep`, `Edit`, `Write`
- Shell: `npm run *`, `npx *`, `node *`
- Git: `status`, `diff`, `log`, `add`, `commit`, `branch`, `checkout`, `fetch`, `pull`, `ls`, `mkdir`
- Agents: `Task`, `WebSearch`, `WebFetch`

### Denied Operations (always blocked)
- `rm -rf *` — destructive file deletion
- `sudo *` — privilege escalation
- `git push --force *` — force push
- Reading `.env` or `.env.*` — secret files

### Hooks

| Event | Trigger | Effect |
|-------|---------|--------|
| `Stop` | Every session end | Verify tests pass, self-review done, no debug code, no TODOs before stopping |
| `PreToolUse` | `git commit` | Verify tests pass, self-review complete, diff is clean before committing |
| `PostToolUse` | Any test run (`npm test`, `jest`, `vitest`, etc.) | Analyze results; block progress if any test fails |

## Git Workflow

### Branch Naming Convention
Feature branches follow the pattern: `claude/[kebab-case-description]-[shortid]`

Examples from history:
- `claude/setup-superpowers-mode-hs038`
- `claude/add-file-index-naming-jRydN`
- `claude/setup-environment-config-1HeuT`

### Workflow
1. Create a branch following the naming convention above
2. Develop and commit incrementally with descriptive messages
3. Push to `origin/<branch-name>` using `git push -u origin <branch-name>`
4. Open a PR when the feature is complete (only when explicitly requested)

## Design Document System

All design documents live in `docs/` and must be registered in `docs/index.md`.

### Index Format
```
{Category Letter}{4-digit number}_{kebab-case-description}.md
```

| Prefix | Category |
|--------|----------|
| A | Architecture |
| B | Backend |
| C | Component |
| D | Data model |
| E | External integrations |
| F | Frontend / UI |
| G | General |
| S | Specification |
| T | Test design |

### Workflow for New Design Docs
1. Check `docs/index.md` for the latest number in the target category
2. Assign the next sequential number (gaps are allowed — never reuse)
3. Create `docs/{INDEX}_{description}.md`
4. Add an entry to `docs/index.md`

See `.claude/rules/file-indexing.md` for the full specification.
