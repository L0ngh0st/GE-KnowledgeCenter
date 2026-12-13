---
type: Chair Reference
title: "The skill directory — per chair, the skill agents worth knowing, with address, version, the Composer's tier and the jam result, nine visited and thirteen unvisited"
description: "The directory at the door of the building: twenty-two skill agents across all twelve chairs, each with its address, a pinned version, the tier the Composer gave on 2026-11-20, a caution where the skill runs code, and a jam result — nine visited between 2026-11-29 and 2026-12-10, eight scored blind by him on his two scores and one, on code, on a design question with an independent read (five preferred over GE alone, all five ruled worth jamming with, four lost to GE alone, all four ruled not needed where the family has a method), thirteen unvisited whatever their reputation; with the rule the five visits support, that a visitor helps where the family has no clear method to act and to expose results, and the packaging rule that the existing world goes first — one run each, one scorer, one model family; no skill was installed outside the Workshop's box; each row's form (instructions only, bundles scripts, or tool-backed plugin), since a visit in the read-only box can measure only the instructions"
status: draft
card: none
serves_all: true
generated: { by: agent:ge-knowledgecenter, at: 2026-11-29T15:30:00+01:00 }
sources:
  - resource: https://raw.githubusercontent.com/jkornobis/GE-KnowledgeCenter/main/chairs/skills-candidates.md
    title: "The 2026-11-20 ratings this directory is seeded from, whose reading and audit notes it does not repeat"
  - resource: https://github.com/anthropics/skills
    title: "anthropics/skills — repository head read through the GitHub API on 2026-11-29"
---

# The skill directory

Audited 2026-12-03 by Agile Auditor against https://github.com/anthropics/skills (the addresses and the forms: nineteen rows were read through the GitHub API on the same day the twentieth, `ux-copy`, on 2026-12-08, and the twenty-first and twenty-second on 2026-12-10, every address resolves and each folder was listed for its form; the tiers, cautions and the other claims on this page were not re-read, and the unvisited rows' versions are still the heads of 2026-11-29).

Re-audit: 90 days — default, not measured (a repository's head moves faster than this page, and the visit pins the version that counts).

Written 2026-11-29 for `GE-KnowledgeCenter#272`, the second page of a pair with `method/the-building.md`: the building's
directory at the door. **A skill is listed here to be called, and a visit is how a row earns anything but *unvisited*.** The Workshop's
`GE-Workshop#397` reads this page to choose a visitor and hands each result back as a proposal; the Library writes the result
in after the Composer has scored it.

## How to read a row

- **Address** is where the skill lives. **Version** is the repository's head commit on **2026-11-29**, read through the GitHub
  API, or, for a visited row, the commit **pinned by the visit**. **Neither is the commit read on 2026-11-20**: the audit of that
  day recorded no commit, so a visit pins the version and the cell is replaced then.
- **Form** says what the folder is, read through the GitHub API on 2026-12-03. **Instructions only:** a `SKILL.md` and reference files, no `scripts/` directory. **Bundles scripts:** the skill ships code. **Tool-backed plugin:** a repository of skills whose value is a program that must run (a browser, a scanner, an installer). **A visit in the read-only box measures the instructions and never the code**, so only the first form can be visited as it stands.
- **Tier** is the Composer's, given one row at a time on 2026-11-20 (`chairs/skills-candidates.md`); an instance records it and
  never assigns it.
- **Caution** is what the 2026-11-20 audit saw where a skill runs code or reaches out. It is a reading of one file, not a clean
  bill; a blank cell means nothing was seen in the file read, not that nothing is there.
- **Verdict** is his, by his ruling of 2026-12-01 (`GE-KnowledgeCenter#272`): *"Join the library and stay a Visitor is the same choice in the end. Know a visitor worth jamming with is the method knowledge worth keeping in library."* A skill is either **worth jamming with, for** a named kind of work, or **visited, not needed where the family has a method**. **No skill content is copied into the Library: the entry is the knowledge.**
- **Lead-bar standing** is where the row stands against his bar for a candidate lead, under the every-chair rule (Composer, 2026-12-12, `GE-KnowledgeCenter#303`, ADR-414): evidence and a blind strong reviewer judge each visit, and his own answer is a clarity note that does not count. It also says whether the row still meets the accuracy floor, which is never less accurate than the family. It is read from the Workshop's re-judging on that card and not re-derived here. **A tier and a verdict are not a standing, and a standing is not a lead.**
- **Jam result** reads **unvisited** for thirteen rows and carries a scored visit for six. A visit is the A/B run of `GE-Workshop#397`: the same task with and
  without the skill, with the task, the Library commit, the skill version and the transcripts pinned, scored blind by him on
  *could act* and *acts as he wants*.

## The directory

| Chair | Skill | Address | Form | Version | Tier | Caution | Family had its own method | Jam result | Lead-bar standing |
|---|---|---|---|---|---|---|---|---|---|
| UX Designer | `frontend-design` | anthropics/skills, `skills/frontend-design` | instructions only | `e4bb5d960d87` (pinned by the visit) | Critical |  | No: no method for visual design | **Worth jamming with, for visual design.** Visited 2026-11-29: preferred over GE alone on a page task (the status page). With the skill 1 and 1; alone 1 and 0; $0.022 against $0.015 | Visited before the rule; **not re-judged.** Counts 0 toward the bar. |
| Design Engineer | `web-artifacts-builder` | anthropics/skills, `skills/web-artifacts-builder` | bundles scripts | `e4bb5d960d` | Emerging |  | not assessed | unvisited | 0 of 3. Not visited. |
| QA Engineer | `webapp-testing` | anthropics/skills, `skills/webapp-testing` | bundles scripts | `e4bb5d960d` | Critical |  | not assessed | unvisited | 0 of 3. Not visited. |
| QA Engineer | `playwright-skill` | lackeyjb/playwright-skill | tool-backed plugin | `dd47a6a023` | Critical |  | not assessed | unvisited | 0 of 3. Not visited. |
| Software Engineer | `superpowers` | obra/superpowers | tool-backed plugin | `22f0b463e7` | Important |  | not assessed | unvisited | 0 of 3. Not visited. |
| Software Engineer, Software Architect | `codebase-design` and `tdd` | mattpocock/skills, `skills/engineering` | instructions only | `7739eaed7f8f`, `3f599139104d` (pinned by the visit) | Critical | | No: no method for code architecture | Visited 2026-12-10 (GE-Workshop#455): **preferred, lightly,** on restructuring this library's `check_okf.mjs`. **Judged differently from the other visits** (code is technical): one blind design question to him, and an independent read against the script. **The prediction held on design and failed on accuracy**: 2 mismatches, 0 hidden behaviour changes and 0 idle layers, against 4, 2 and 2 for the family alone, which **failed by the card's own rule**. $0.0143 against $0.0101. The visitor arm **only skimmed** the skills (search excerpts except two reference files). **Worth jamming with, for code design** (Composer, 2026-12-10, untraced); tier **Critical**, given by him the same day | **Out.** 2 visits: 1 win (`GE-Workshop#455`), 1 loss (`GE-Workshop#476`, less accurate). Accuracy floor not met. |
| Software Engineer | Trail of Bits security skills | trailofbits/skills | tool-backed plugin | `149d7b21f4` | Important |  | not assessed | unvisited | 0 of 3. Not visited. |
| Software Architect | `mcp-builder` | anthropics/skills, `skills/mcp-builder` | bundles scripts | `e4bb5d960d` | Important |  | not assessed | unvisited | 0 of 3. Not visited. |
| Software Architect | `adr-skill` | skillrecordings/adr-skill, `skills/adr-skill` | bundles scripts | `2fc2269f83` | Critical | Three Node scripts, not read; no license visible; installs through npm | not assessed | unvisited | 0 of 3. Not visited. |
| Software Architect | `architecture-decision-records` | wshobson/agents, `plugins/documentation-generation/skills/architecture-decision-records` | instructions only | `c96b5f6552db` (pinned by the visit) | Important |  | Yes: the decision log's house format | **Visited, not needed where the family has a method.** 2026-11-30: worse than GE alone on rewriting ADR-412 in the log's format; predicted before the run, and confirmed. With the skill 1 and 0; alone 1 and 1; $0.008 against $0.006 | Visited before the rule; **not re-judged.** Counts 0 toward the bar. |
| Software Architect | `documentation-and-adrs` | addyosmani/agent-skills, `skills/documentation-and-adrs` | instructions only | `e997ac5b9a` | Important |  | not assessed | unvisited | 0 of 3. Not visited. |
| Content Designer | `internal-comms` | anthropics/skills, `skills/internal-comms` | instructions only | `e4bb5d960d87` (pinned by the visit) | Emerging |  | Yes: his rules for what reaches him | **Visited, not needed where the family has a method.** 2026-11-29: worse than GE alone on a message to him (the close-out of GE-Workshop#388). With the skill 1 and 0; alone 1 and 1; $0.010 against $0.009 | Visited before the rule; **not re-judged.** Counts 0 toward the bar. |
| Content Designer | `ux-copy` | anthropics/knowledge-work-plugins, `design/skills/ux-copy` | instructions only | `2d6f7e22dd25` (pinned by the visit; the skill folder's last commit, 2026-03-13) | Important | | No: the Library holds no page on product microcopy | Visited 2026-12-09 (GE-Workshop#451): **preferred over GE alone** on rewriting the watcher editor's 403 message; predicted before the run, **held on structure and failed on accuracy**. With the skill 1 and 1; alone 1 and 0; $0.0073 against $0.0045; **no reason given**. **The independent reader found the visitor's draft the more accurate: 0 errors and 0 invented claims, 5 unsupported, against 1, 1 and 3.** **Both drafts dropped the only working route**, which the fact read caught and his scores did not. **Worth jamming with, for product microcopy** (Composer, 2026-12-09, untraced); tier **Important**, given by him the same day | **0 of 1.** The reviewer preferred the family. Accuracy intact. |
| Content Designer | `brand-guidelines` | anthropics/skills, `skills/brand-guidelines` | instructions only | `e4bb5d960d` | Critical |  | not assessed | unvisited | 0 of 3. Not visited. |
| Agile Auditor, Agile Facilitator | `skill-creator` | anthropics/skills, `skills/skill-creator` | bundles scripts | `e4bb5d960d` | Important |  | not assessed | unvisited | 0 of 3. Not visited. |
| Product Owner, Software Architect | `get-shit-done` | gsd-build/get-shit-done | tool-backed plugin | `bdcaab2c75` | Critical |  | not assessed | unvisited | 0 of 3. Not visited. |
| Product Owner | `triage-issue` | atlassian/atlassian-mcp-server, `skills/triage-issue` | instructions only (it calls Atlassian tools through a connector) | `e7b96a35085b` (pinned by the visit) | Emerging | | Exposing yes (ranking and presentation pages); acting no | Visited 2026-12-10 (GE-Workshop#449): **the family alone preferred**, 1 and 1 against 1 and 0, his why *"More structured answer"*; the case the visit's card named as weakening the rule. **The visitor's draft was the more accurate** (0 invented claims against 1). $0.0111 against $0.0104. **A first run was void: unprompted, the visitor arm never opened the skill**. No Jira, connector or company data was used. **Visited, not needed where the family has a method** (Composer, 2026-12-10, untraced); tier **Emerging**, given by him the same day | **0 of 1.** The reviewer preferred the family. Accuracy intact. |
| Accessibility Specialist | `accessibility-review` | anthropics/knowledge-work-plugins, `design/skills/accessibility-review` | instructions only | `5e504ae11498` (pinned by the visit) | Critical |  | Yes: its rules for audits for him | **Visited, not needed where the family has a method.** 2026-11-30: worse than GE alone on an audit of his status page. With the skill 1 and 0; alone 1 and 1; $0.017 against $0.006 | Visited before the rule; **not re-judged.** Counts 0 toward the bar. |
| Accessibility Specialist | `a11y-audit` | alirezarezvani/claude-skills, `engineering-team/a11y-audit/skills/a11y-audit` | bundles scripts | `d3cc4c6202` | Critical | Bundles Python scripts, not read; its fix option edits project source files | not assessed | unvisited | 0 of 3. Not visited. |
| Accessibility Specialist | AccessLint skills | AccessLint/skills | tool-backed plugin | `d460dabd4d` | Important | Runs unpinned npm packages, can launch Chrome and attach to a signed-in session, optional hosted service that stores findings | not assessed | unvisited | 0 of 3. Not visited. |
| Reliability Engineer | `postmortem-writing` | wshobson/agents, `plugins/incident-response/skills/postmortem-writing` | instructions only | `c96b5f6552db` (pinned by the visit) | Important |  | No: no postmortem page in the Library | Visited 2026-12-02: **preferred over GE alone** on a postmortem of an incident of that day (GE-Workshop#428); predicted before the run and held. With the skill 1 and 1, his why *"Clear table of actions"*; alone 1 and 0; $0.0131 against $0.0095. **An independent reader found the preferred draft the less accurate: 2 errors and 3 unsupported claims, against 1 and 1.** **Worth jamming with, for postmortem structure** (Composer, 2026-12-03, GE-KnowledgeCenter#303), with the independent fact read kept beside every use | **Out.** 1 visit: the reviewer preferred it, but it was less accurate than the family. Accuracy floor not met. |
| User Researcher | `user-interview-synthesis` | mohitagw15856/pm-claude-skills, `skills/user-interview-synthesis` | instructions only | `90ec080d4e` (pinned by the visit) | Emerging |  | No: no method for synthesising what a user says | **Worth jamming with, for research synthesis.** Visited twice. First run 2026-11-30: family alone preferred, against the prediction, because the drafters were handed his words and not the existing world. **Rerun 2026-12-01 with the existing world packed first: preferred over GE alone** on research synthesis, 1 and 1 against 1 and 0 | Visited before the rule; **not re-judged.** Counts 0 toward the bar. |

**All twelve chairs have at least one row**; the Agile Facilitator and the Agile Auditor share one, and several skills
serve two chairs. **Twenty-two rows: nine visited, thirteen unvisited.** The tiers say how much the Composer wants a chair to know a skill, not
how well it works.

## Ten visits, read together

**The record is `GE-Workshop#397`**, where each visit is pinned: the task, the Library commit, the skill's files by hash, both
transcripts and the cost of each run. Each visit ran the family's agent, boxed and on the same small model, once alone and
once with the skill's files bound read-only into its box, and he scored the two drafts blind, without knowing which held
the skill.

**On the nine first visits, five visitors won and four lost, scored by him.** The tenth, a second visit to one row, is in the table on `method/when-to-call-a-visitor.md`. The rule the Workshop records, in his words of 2026-11-30 (`GE-Workshop#397`, comment 8219):
**a family gains from a visitor where it has no clear, established method to act on the work or to expose its results.** The
column *Family had its own method* is the Workshop's reading of each visit against that rule, and the Library carries it and does
not own it. Seven predictions were written before their runs, counting the tenth visit. Two held. One, on `user-interview-synthesis`, failed on the first run and held on the rerun. Three held on structure or design and **failed on accuracy**: `ux-copy` and the code-architecture pair, twice. One, on `triage-issue`, **failed on both halves**.

**Why the first run of that visitor failed, in his words (2026-11-30):** the drafters were handed what he said and *not the existing
world*, so they wrote from a blank world. **The packaging rule that follows binds every visit: the existing world goes first**,
meaning the open issues with their numbers and states, and what is already built, before the task. His second correction is how
results reach him: **terse and executive, with issue numbers, and not an account of the process.** A visitor that exposes results in
an explanatory mode loses to a family that does not, even when its method is better.

**A standing ruling reads every row** (Composer, 2026-12-03, GE-KnowledgeCenter#303): a visitor is called for **method and presentation**, where the family has neither, and **its accuracy is never taken on trust**; every visit keeps an independent fact read beside his score. *Preferred* on a row therefore means preferred on how the result is built and shown, never that it is right. **The sixth visit is the case:** the preferred draft of `postmortem-writing` was the less accurate one. **The seventh is the other direction:** the preferred `ux-copy` draft was the more accurate, and both drafts still dropped the only working route, which only the fact read caught.

**What the ten cannot say.** One run each, one scorer, one task per skill, and every agent is the same model family, so agreement between drafts is not corroboration. **Ten is a pattern and not a rate**, and a *visited* row is a finding about one task, not a
rating of the skill.

## Form, and what a visit can measure

**All ten visits were of instructions-only skills**, which the listing of 2026-12-03 and the folder read on 2026-12-08 confirm: none of the nine visited has a `scripts/` directory. **Eleven of the twenty-two rows are of that form, six bundle scripts and five are tool-backed plugins**, so for eleven rows a visit would measure only their words. A result on a row therefore says how the instructions read to a model, never what the skill's code does, and **a skill whose value is its code (`a11y-audit`, `webapp-testing`) cannot be judged by the read-only box at all.** Visiting those needs a box that can run code, which is a decision of the Workshop and the tower (`GE-Workshop#440` names one case).

## Toward a chair's lead

His bar for a **candidate** lead (Composer, 2026-12-10, GE-KnowledgeCenter#303): three scored visits in the chair's field on three different real tasks, preferred in two, never less accurate than the family in all three; only his ruling promotes. **Each visited row holds one real task so far, so none is near enough to be a candidate**; `user-interview-synthesis` ran twice on one task, which counts once. The full rule is `method/when-to-call-a-visitor.md`.

**Updated 2026-12-12 (`GE-Workshop#476`).** The second code visit, on `check_forecasts.mjs`: `codebase-design` and `tdd` were preferred and less accurate (two false claims against none). Re-judged the same evening by evidence and a blind strong reviewer (`method/when-to-call-a-visitor.md`), they stand at one win and one loss. They can no longer qualify. Their tier and verdict, *Critical* and *worth jamming with*, are unchanged: both are his rulings.

## How a row changes

**Only a scored visit changes a jam result**, and a result comes with the visit's pinned record: the task file, the Library
commit, the skill version, the transcripts, and the two scores as he gave them. The Workshop hands a result back as a
proposal on `GE-Workshop#397`; the Library writes it here and in the jam list after he has scored. **A skill that scores worse
than the Library alone is recorded the same way**: the directory holds findings, not endorsements, and a *worse* is a finding.

**Adding a row is the Composer's.** A new skill enters as *unvisited* with a tier he gives; an instance that finds one proposes
it with the address and the version it read, and does not tier it.

## What this page does not do

**It installs nothing, runs nothing and recommends nothing.** A skill can run code; Anthropic's own guidance is to install only
from trusted sources and to read a skill's files first (`method/skill-authoring-lessons.md`), and the cautions above are the
little the audit saw. **It does not say a Critical skill works**: *Critical* is the Composer's weight on knowing it. **It does
not carry the jam list's fourteen items**, which are methods to test and not skill agents to call (`chairs/jam-list.md`).

## What would test it

A second visit of a skill already visited, by a second session from the pinned files, comparing its transcripts with the
first: that is the reproducibility `GE-Workshop#397` asks for, and it has not been made. Until it is, every *visited* cell is one
run and one scorer.
