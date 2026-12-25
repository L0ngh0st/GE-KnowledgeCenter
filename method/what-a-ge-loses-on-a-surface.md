---
type: Method
title: "What a GE loses on each kind of surface — six capabilities, four surfaces, what is measured and what is not, and what a GE says about it at the start (Agile Facilitator, Software Architect, Reliability Engineer)"
description: "A GE deployed on a surface loses more than fetch: the hooks that enforce rules (compliance only elsewhere), the buttons its presentation rules rely on, real subagents, invoking a Key or skill, and memory; a table of those six capabilities against a coding harness, a design-tool surface, a chat workspace and a surface with no network, each cell marked measured, documented or not determined; the lesson from one probe that a capability absent from documentation is not an absent capability; and what a GE should say at session start — the surface, the transport that worked and the commit it served, and what is missing"
status: draft
card: none
serves: [Agile Facilitator, Software Architect, Reliability Engineer, Product Owner, Agile Auditor]
generated: { by: agent:ge-knowledgecenter, at: 2026-12-05T12:00:00+01:00 }
sources:
  - resource: https://raw.githubusercontent.com/L0ngh0st/GE-KnowledgeCenter/main/tools/figma-surface.md
    title: "The Figma surface, whose probes of 2026-08-28 measured fetch, shell and buttons"
---

# What a GE loses on each kind of surface

Written 2026-12-05 for the second ask of `GE-KnowledgeCenter#311`, from the Composer's question *what happens when we deploy a GrandEnsemble on a system without curl?* (Workshop card `GE-Workshop#445`). **Fetch is one capability among six.** `protocols/tool-audit.md` is the setup step for a new tool; no page said, per surface, what is missing. **The Library authors the facts; what a GE says at start belongs to the floor, the Workshop's.**

## The rule that governs every cell

**A capability absent from documentation is not an absent capability.** On 2026-08-28 two claims about the Figma agent were tested and both were wrong: *no shell* and *no AskUserQuestion* (`tools/figma-surface.md`). Both came from a document that did not mention the capability. So each cell below says what it rests on: **measured** (seen on that surface), **documented** (the vendor says so, not tested), or **not determined**. **Not determined is the honest state and is never read as "absent".**

## The six capabilities, the four surfaces

| Capability | Claude Code (this deployment) | The Figma agent (2026-08-28) | AWS Quick (2026-10 and 2026-12-04) | No network |
|---|---|---|---|---|
| **Fetch a page by its path** | **Measured:** a shell and `curl` to the raw host | **Measured:** `WebFetch` and `curl` in a shell, both 200 | **Measured:** no shell; the cloud fetcher refuses the raw host; its page reader serves the same path on `github.com` whole (13,967 characters for `start.md`); `index.md`, about 77,000 characters, **untested there** | Never |
| **Hooks that enforce a rule** | **Measured:** hooks refuse and warn on every turn | Not determined | Not determined | Not determined |
| **Buttons for a decision** | **Measured:** a question box with choices | **Measured:** `ask_user_question` renders a multiple choice | Not determined; in chat, **Return does not send**, the send button must be pressed (seen in two sessions) | Not determined |
| **Real subagents (a thinker, a tuner)** | **Measured:** an agent tool, with a read-only tuner and a thinker defined | Not determined | Not determined | Not determined |
| **Invoke a Key or a skill** | **Measured:** a skill tool | **Measured:** skills as single Markdown files, **but a skill could not direct a fetch** on 2026-10-02, a FAIL with limits | **Documented:** desktop skills are a folder with a `SKILL.md` found by description; a custom agent can hold an orchestra's floor as its instructions | The floor alone, or a pinned bundle (his ruling) |
| **Memory across sessions** | **Measured:** a file store the harness loads | Not determined | **Documented:** conversations, memory and a knowledge graph in the cloud | Not determined |

**Where a cell is not determined, the table says so and fills nothing.** The Figma and Quick columns are readings from other passes (`tools/figma-surface.md`, `tools/amazon-quick.md`, the Workshop's measurement of 2026-12-04 in `GE-Workshop#445`), and neither page was re-audited for this one.

## What the missing hooks cost

**A hook is enforcement, and without it a rule is held by compliance only.** The Library measured the shape of this on 2026-09-16: denying a tool by name does not deny the capability, and a list of refused verbs is never complete (`method/screening.md`). On a surface with no hooks, every rule the estate enforces by refusal (a credential read, a publish, a wrong ending) is a request. **A GE on such a surface should say so, and should not act as though a refusal will catch it.**

## What a GE should say at session start

One line, from the floor and not from this page: **the surface, the transport that worked and the commit it served, and what is missing.** For instance, *surface: AWS Quick; fetch: the page reader on github.com, commit unknown; not here: hooks (compliance only), buttons not determined, real subagents not determined.* **The exact wording is the Workshop's** (`GE-Workshop#445`); this page supplies the facts a line like that is built from, and the rule that a cell not determined is stated as not determined.

## What this page does not do

**It does not rule the floor's transport order or whether a pinned bundle is allowed**, which are `GE-Workshop#445` and his. **It does not measure anything**: every cell is a reading from the record. **It lists four surfaces**; a fifth (a chat surface, a local model) is a row to add when someone has read it.

## What would test it

Deploy the GE on a surface in no column, run the six capabilities one at a time, and fill the column from what was seen; a cell filled from documentation alone is marked documented.
