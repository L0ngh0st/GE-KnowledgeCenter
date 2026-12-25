---
type: Method
title: "What each chair knows, uses and can call — the three layers read side by side, and where the visitors leave a seat unmeasured (Agile Facilitator, User Researcher, Product Owner)"
description: "A study of the twelve chairs against three layers: what a chair knows (its field references), what it uses (the tool pages and the levers its seat requires) and what it can call (the visitor directory); with the finding that the two chairs whose seat breaks without a tool are the two whose visitors cannot be measured in the read-only box, that every visitor win so far sits on a chair with no established method, and a reading of the Agile Auditor's seat, whose instruments are the Workshop's scripts and not this library's"
status: draft
card: none
serves: [Agile Facilitator, User Researcher, Product Owner, Agile Auditor]
generated: { by: agent:ge-knowledgecenter, at: 2026-12-07T13:50:00+01:00 }
sources:
  - resource: https://raw.githubusercontent.com/L0ngh0st/GE-KnowledgeCenter/main/chairs/skill-directory.md
    title: "The visitor directory, read on 2026-12-07"
  - resource: https://raw.githubusercontent.com/L0ngh0st/GE-KnowledgeCenter/main/tools/chair-levers.md
    title: "The chair levers, which chairs require which lever, read on 2026-12-07"
---

# What each chair knows, uses and can call

Audited 2026-12-07 by User Researcher against https://raw.githubusercontent.com/L0ngh0st/GE-KnowledgeCenter/main/chairs/skill-directory.md (**partial**: the library's own pages, plus the first lines of the Workshop's auditor scripts for the last section; no tool, skill or vendor page was fetched, and the library holds no roster, so who occupies each seat is not here).

Re-audit: 90 days — default, not measured (it moves when the directory, a lever ruling or a visit moves)

Written 2026-12-07 on the Composer's order: *study, now we have visitors, which tool each chair knows and uses.* **A study, not a ruling:** it reads three layers the library already holds and puts them in one table. It rules nothing.

## The three layers, and where each lives

- **Knows.** What the chair's field references name: the libraries and methods it is expected to hold (`chairs/*_references.md`). Knowledge, not a capability to act.
- **Uses.** The tool pages that name the chair, and **the lever its seat requires**, if one was ruled (`tools/chair-levers.md`). A required lever is the only layer where the chair would be *broken* without it.
- **Can call.** The visitor skills filed under the chair (`chairs/skill-directory.md`), with the visit's result where one was scored.

## The table

| Chair | Knows (references name) | Uses (tool pages) | Requires | Can call (visitor, result) |
|---|---|---|---|---|
| Agile Facilitator | routing, Lean UX, Agile | `mcp-and-subagents`; serves `wekan` | not reviewed | `skill-creator` (shared), unvisited |
| Agile Auditor | pattern detection | none | not reviewed | `skill-creator` (shared), unvisited |
| UX Designer | | `figma-mcp-remote`, `figma-mcp-desktop`, `figma-surface`, `figma-method` | none, deliberately | `frontend-design`: **worth jamming with, for visual design** |
| Design Engineer | | `style-dictionary`, `tokens-studio`, `storybook` | `moves-tokens-between-design-and-code` | `web-artifacts-builder`: unvisited, bundles scripts |
| Accessibility Specialist | axe-core, ACT Rules | `axe-core` (serves), `playwright` via its lever | `reads-a-running-interface` | `accessibility-review`: **not needed, family has a method**; `a11y-audit`, AccessLint: unvisited, code-backed |
| Software Engineer | Zod, tRPC, Vitest, Playwright | `git`, `zod`, `vitest`, `storybook` | not reviewed | `superpowers`, Trail of Bits: unvisited, tool-backed |
| QA Engineer | Playwright, Vitest, Pact, Chromatic | `playwright`, `vitest`, `storybook` | `reads-a-running-interface` | `webapp-testing`, `playwright-skill`: unvisited, code-backed |
| Content Designer | i18next | `i18next` | not reviewed | `internal-comms`: **not needed, family has a method**; `brand-guidelines` unvisited |
| Product Owner | | `jira`, `wekan` | not reviewed | `get-shit-done` (shared): unvisited, tool-backed |
| User Researcher | | `web-research`, `pdf-reading`; `amazon-quick` at most | **open** (web research) | `user-interview-synthesis`: **worth jamming with, for research synthesis** |
| Software Architect | Changesets | `sigstore-cosign` | not reviewed | `mcp-builder`, `adr-skill`, `documentation-and-adrs`, `get-shit-done`: unvisited; `architecture-decision-records`: **not needed** |
| Reliability Engineer | Kubernetes, OpenTelemetry | `opentelemetry` | not reviewed | `postmortem-writing`: **preferred, but the less accurate draft** |

## What the table shows

1. **The two seats that break without a tool are the two a visit cannot measure.** The QA Engineer and the Accessibility Specialist require `reads-a-running-interface`; their code-backed visitors (`webapp-testing`, `playwright-skill`, `a11y-audit`, AccessLint) are the ones the read-only box measures only by their words (`method/when-to-call-a-visitor.md`). **The only visitor visited for the Accessibility Specialist is the one that is not code-backed, and it lost.** So the chairs where a tool matters most have the least evidence about their visitors, and the code-running box that `GE-Workshop#440` asks for is what would close it.
2. **Every visitor win so far sits on a chair where the family had no established method** (UX Designer, User Researcher, Reliability Engineer), which is his rule seen from the chair side. Every loss sits where the family had one (Content Designer, Accessibility Specialist, Software Architect).
3. **Six of the twelve chairs have no ruled lever and no visited visitor.** Agile Facilitator, Agile Auditor, Software Engineer, Product Owner, Software Architect and (as lever) Reliability Engineer read *not reviewed* and *unvisited*. **That is unexamined, not empty** (`tools/chair-levers.md`, the two blanks).
4. **The Agile Auditor's seat looks thin only in this library.** It has no tool page and shares one visitor, but its instruments exist elsewhere (see the next section), so the table reads its seat as emptier than it is.
5. **Knows and uses diverge.** The references name libraries (Pact, Chromatic, Changesets, Kubernetes) that have no tool page, so a chair is expected to *know* more than any page shows it *using*.

## The Agile Auditor's seat, read on its own

**The chair is no family's and is present in every ensemble** (`chairs/the-twelve-chairs.md`), so its instruments are the room's, not a domain's. Read on 2026-12-07 against the Library's pages and the file headers of the Workshop's `scripts/` (headers only; the scripts were not run):

| Layer | What it holds |
|---|---|
| **Knows** | The limits of its own judgment (LLM-as-judge bias), a failure catalogue (MAST) and attribution since, drift detection, sycophancy, error propagation, unfaithful reasoning, online guardrails: nine entries (`chairs/agile_auditor_references.md`) |
| **Acts with** | A detection catalogue of zero-tolerance and third-recurrence patterns (`method/agile_auditor_catalog.md`), and **a second body of scripts at the Workshop**: a transcript condenser and a checker that asks a local model whether the log matches a recorded pattern (`agile_auditor_extract.mjs`, `agile_auditor_check.mjs`), the decision counter (`count_decisions.mjs`), the ruling-trace check and the blind scoring sheet for the standing measure |
| **Can call** | `skill-creator`, shared and unvisited. **No visitor in the directory is about detecting patterns in a run** |

**Three readings, none of them a ruling.**

1. **The seat's tools are Workshop scripts, which this library does not carry.** It holds the four gates and the manifest builder, and the rest of the auditor's instruments are one repository away. A reader of the Library alone sees a chair with no tool; that is where the library's boundary falls, not an absence of tools.
2. **Three of the nine references name instruments the chair could use and no page covers them**: Evidently (drift), the OpenTelemetry generative-AI conventions (online signals; `tools/opentelemetry.md` exists but is filed under the Reliability Engineer) and the failure-attribution tooling. Whether any is wanted is a Tool Discovery question, the Composer's to open.
3. **No visitor fits the work today.** The rule of `method/when-to-call-a-visitor.md` asks whether the family has a method to act and one to expose results: the catalogue is an acting method and the pattern line (*pattern, count, one action*) is an exposing one, so the rule says *do not call one*, unless the auditing has to run on code the box cannot yet run.

**Update 2026-12-09:** the Workshop answered (`GE-Workshop#448`) and the facts are written in `tools/agile-auditor-instruments.md`: only two of the five are the Auditor's own, and the one that gives it independence cannot run when no local model is served.

**What is the Composer's.** Whether the Auditor's Workshop scripts get a tool page here (one author per artifact: the Workshop would write the facts, the Library the page), and whether a Chair Review of the seat is wanted, since its lever line reads *not reviewed*.

## What this does not do

It does not assign a visitor to a chair, tier one, or promote a lever. **Occupancy is not here:** which musician sits in each seat, and what that musician carries, is one estate's `roster.md`. The *Knows* column reads the references' headline libraries only, not every entry, and an empty cell means none was seen in the lines read, not that the chair knows nothing.

## What would test it

Re-read the three layers after the next Chair Review or the next scored visit; a row that moved shows what the study missed. **If the code-running box is built, visit one code-backed visitor for the QA Engineer first**, since that seat both requires a tool and holds two.
