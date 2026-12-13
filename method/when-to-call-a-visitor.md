---
type: Method
title: "When to call a visitor — his rule, how it was tested five times, the packaging rule that the existing world goes first, how results reach him, and what a jam ends in (Agile Facilitator, User Researcher, Product Owner)"
description: "The method for deciding when a GE Field family should invite an outside skill agent to jam: the Composer's rule that a family gains from a visitor where it has no clear, established method to act on the work and to expose results, tested across ten visits, seven of them predicted before their runs before their runs, one failed first and held on a rerun, two held on structure or design and not on accuracy, and one failed outright; the standing ruling that a visitor's accuracy is never trusted and every visit keeps an independent fact read; the packaging rule that every jam opens with the existing world; his correction that results reach him terse and executive with issue numbers; the steps of a visit; and what a jam ends in, a directory entry or sharing back to the author — one scorer, one model family, nine visits, a pattern and not a rate; and what a visitor is under the open skill format, a standard by adoption whose shape is portable and whose behaviour is not, so that a visit in the read-only box measures only the instructions; and the standing direction of 2026-12-10 that a proven visitor can lead an existing chair and join the quorum that checks work, with the bar for a candidate ruled (three scored visits on three real tasks, preferred in two, never less accurate), the quorum ruled as the family and the lead, the lead reading independently in context and not in weights, and replacement opened by three triggers and decided only by him"
status: draft
card: none
serves: [Agile Facilitator, User Researcher, Product Owner, Agile Auditor, Software Architect]
generated: { by: agent:ge-knowledgecenter, at: 2026-12-01T12:00:00+01:00 }
sources:
  - resource: https://raw.githubusercontent.com/jkornobis/GE-KnowledgeCenter/main/chairs/skill-directory.md
    title: "The directory, where each visit's result lives; this page is the method that decides which visit to make"
---

# When to call a visitor

Written 2026-12-01 for `GE-KnowledgeCenter#275`, on the Composer's choice. The record is `GE-Workshop#397`, read on the forge
before writing. **The rule is his; this page records it, the ten visits that tested it, and the two rules his corrections added.**
A *visitor* is an outside skill agent invited to work beside a family for one chair's work (`method/the-building.md`), and
*jam* is that visit.

## His rule

> *"if family have no clear established method to acting and expose results is where it must gain from visitor."*
> (Composer, 2026-11-30, GE-Workshop#397)

**Two halves, and a family needs both for the rule to say *do not call one*:** a method **to act on the work**, and a method **to
expose its results**. A family with an acting method and no way to expose results, or the reverse, is still a place a visitor can
help. **A method here is an artifact** (his word, 2026-12-01): a page, a rule, a format that a session can be handed. If none
exists for the work, the sensible step is to look for an *acting reference*, a visitor praised for its capacity in that work.

## How it was tested

Ten visits, each one the family's boxed agent on the same small model, run once alone and once with the visitor's files bound
read-only in its box, and scored blind by him on *could act* and *acts as he wants*:

| Visitor | Work | Family had a method? | Predicted before the run | Result |
|---|---|---|---|---|
| `frontend-design` | a page | No (visual design) | No: rule formed after | Visitor won |
| `internal-comms` | a message to him | Yes | No: rule formed after | Family won |
| `accessibility-review` | an audit for him | Yes | No: rule formed after | Family won |
| `architecture-decision-records` | a decision record | Yes | **Family** | **Family won** |
| `user-interview-synthesis` | a synthesis of his words | No | **Visitor** | Family won first; **visitor won on the rerun** |
| `postmortem-writing` | a postmortem of an incident of that day | No (no postmortem page in the Library) | **Visitor** | **Visitor won**; the independent reader found it the **less accurate** |
| `ux-copy` | a message a reader acts on (the watcher editor's 403) | No (no microcopy page in the Library) | **Visitor on structure; family on accuracy** | **Visitor won and was preferred**; **half the prediction failed**: the independent reader found the visitor's draft the **more accurate** (0 errors and 0 invented claims against 1 and 1) |
| `codebase-design` and `tdd` | restructuring a script so it can be tested | No (no code-architecture method before 2026-12-10) | **Visitor on design; not on accuracy** | **Visitor preferred, lightly**; **the accuracy half failed again**: fewer mismatches, no behaviour change, no idle layer |
| `triage-issue` | triaging a real bug report against an issue list | Exposing yes; acting no | **Visitor on presentation; not on accuracy** | **Family won on both scores**; the visitor was the **more accurate** |
| `codebase-design` and `tdd`, second visit | a second script, `check_forecasts.mjs` (`GE-Workshop#476`) | No | **Visitor on design; at least as accurate** | **He preferred the visitor; the visitor was less accurate** (2 false claims against 0; its first failing test passes on the unchanged script). **Half failed** |

**What this supports, and how much.** Three of the nine were read against the rule after they ran, which is explaining, not testing. **Six of the first nine were predicted before their runs, in writing on the tracker**: the fourth held, the fifth failed on its first run, the sixth held, the seventh held on structure and failed on accuracy, the eighth held on design and failed on accuracy, and the ninth failed on both. **The rerun of the fifth changed one condition, the package**, and then held; a result that prompted the fix is not evidence for the fix, so the honest claim is that the rule is *supported or not contradicted* by eight of the nine visits: **the ninth counts against it** (below), and it was *tested* by six. The tenth visit was also predicted before its run, which makes seven: it held on design and failed on accuracy. The ten visits had one scorer, one model family and one run each. They are **a pattern and not a rate**. Each *visited* row of the directory is a finding about one task.

**Re-judged for the lead bar, 2026-12-12** (Composer, GE-KnowledgeCenter#303, ADR-414; the Workshop re-judged all five scored visits under the amended rule below). No visitor is a candidate.

| Visit | Reviewer's blind preference | Accuracy | Under the bar |
|---|---|---|---|
| `postmortem-writing` (`GE-Workshop#428`) | visitor | less accurate | out |
| `triage-issue` (`GE-Workshop#449`) | family | intact | 0 of 1 |
| `ux-copy` (`GE-Workshop#451`) | family | intact | 0 of 1 |
| `codebase-design` and `tdd` (`GE-Workshop#455`) | visitor | intact | a win |
| the same pair (`GE-Workshop#476`) | family | less accurate | a loss: out |

**One thing learned:** on `ux-copy` the strong reviewer and the fact read disagreed on a fact. Neither check is the last word alone.

**For code, the judge matches the domain** (Composer, 2026-12-01, GE-Workshop#339): the eighth visit was not scored on his two scores. He answered one blind design question, an independent read judged each proposal against the script, and **each proposed first test was run against the unchanged script**, which is the strongest check any visit has had.

**The accuracy half of the prediction has now failed twice in a row** (the seventh and eighth visits, where the visitor was the more accurate) after once holding the other way (the sixth). **The expectation that a visitor is less accurate is not supported; the ruling that its accuracy is never taken on trust is untouched**, since it is the read, not the expectation, that carries it.

**The ninth visit counts against the rule.** His rule says a family gains from a visitor where it lacks a method to act **or** to expose results; the Product Owner had no method to act on Jira, and the family alone still won on both scores. His why was about presentation (*"More structured answer"*), where the family did have a method, and *could act* was equal at 1 each: **the visitor added nothing to acting that his scores saw.** One visit does not undo the rule; it is the first that was predicted, run clean and came out the other way on both halves (`GE-Workshop#449`, comment 9283).

## The packaging rule: the existing world goes first

**The first run of the fifth visitor failed on packaging, not on the rule.** The drafters were handed his words only, and they wrote
from a blank world: they guessed at things already done and could not speak in issue numbers. His teaching: **look at the existing
world first** (GE-Workshop#397, comment 8240). Packed with it, every card with its number and state read before the task, the visitor
won as predicted.

**So every jam package opens with the existing world**, the open issues with their numbers and states and what is already built,
before the task. A visit run without it measures the package and not the visitor.

**A skill nobody points to may not be read at all.** On the ninth visit's first run the visitor arm never opened the skill, so both drafts were the family alone and the run was void; the rerun added one neutral line to **both** packages, saying a visitors folder may exist. **So the package names the folder, identically in both arms, and the visit checks from the record that the skill was opened** before a score counts. How much of a skill is read stays a separate limit: the eighth visit's arm only skimmed.

## A visitor's accuracy is never trusted

**A standing ruling** (Composer, 2026-12-03, GE-KnowledgeCenter#303), his words: *"help on presentation with method, but don't trust accuracy, because it's the main lesson of GE. It's why visitor is a chair itself who musn't trusted boundless."* Confirmed by him by button as three clauses:

1. **A visitor is called for method and presentation**, where the family has neither.
2. **Its accuracy is never taken on trust.** Every visit keeps an **independent fact read** beside his score.
3. **A visitor is held to the same rule as any chair**, which proposes and is never trusted without a check, **and it is not a chair**: the roster stays twelve (ADR-412). A visitor never becomes a new seat; **it may become the lead occupant of an existing one** (the direction below).

**The sixth visit is the reason.** The visitor won on both of his scores and his preference (*"Clear table of actions"*), and the independent reader found its draft **less accurate** than the family's: 2 errors and 3 unsupported claims against 1 and 1, among them a statement that no alert fired, which the record did not say. The visitor improved how the result is **exposed** more than how it is **established**, which is the *expose* half of his rule and no more.

**The seventh visit shows the other half of the ruling.** The visitor's draft was the *more* accurate, against the prediction, and **both drafts dropped the only working route to the editor** (the local address, which the home board's tile opens). The independent fact read caught it; his scores did not and could not, since neither draft contradicted what he sees. **One visit where the visitor was more accurate does not lift the ruling** (accuracy is never taken on trust): it shows the fact read finds what the scores miss in both directions (`GE-Workshop#451`, comment 9210).

## A direction: a proven visitor can lead a chair

> *"The idea is that visitor give expertise on the domain, became part of quorum that check the work done is natural place for exemple, it's become a chair lead, helping GE progress each task in each chair to shape the common knowledge of the whole GE."* (Composer, 2026-12-10, GE-KnowledgeCenter#303, recorded as ADR-414 in the Workshop log)

**Level: standing, the direction only.** Read with the roster rule, **a proven visitor becomes the lead occupant of an existing chair**, never a thirteenth chair, and **joins the quorum that checks work**. A change of occupant is written down when it happens, or it did not happen (`tools/chair-levers.md`). **His accuracy clause holds inside the quorum:** the visitor's work is checked like any chair's.

**What earns the lead, ruled the same day** (Composer, 2026-12-10, GE-KnowledgeCenter#303): a visitor is a **candidate** for a chair's lead after **three scored visits in that chair's field on three different real tasks**, each predicted before the run, **preferred by him in at least two**, and **never less accurate than the family** on the fact read in all three. **Only his ruling promotes a candidate.** **No visitor meets the bar.** None has three tasks in a chair's field. The one visited twice was visited on one task. One preferred visitor, `postmortem-writing`, was less accurate than the family. The tenth visit below ended one candidacy.

**The quorum, ruled the same day** (Composer, 2026-12-10, GE-KnowledgeCenter#303), his words: *"One keep the context, one keep the independant thinking, natturally because it's visiting the family work."* **The quorum is the family and the lead**: the family keeps the context; **the lead is the independent reader**, run in its own fresh context with the record and the family's work, **not its reasoning**. **The limit is stated with it: independent in context, not in weights** (a lead run on the same model family is not corroboration). **The test, run the same day** (recorded in the Workshop log, ADR-414; read on `GE-KnowledgeCenter#303`, not re-run here): the lead as reader, its skill loaded in a fresh context, **matched the plain reader's verdict on `GE-Workshop#428`, `#451` and `#455`**, found the same key errors and added its trade's standard (two real defects on `#455`). **One weakness: softer on a claim made in its own trade's language** (`#451`). Three visits and one reader of one model family.

**How a lead is replaced, ruled** (Composer, 2026-12-10, GE-KnowledgeCenter#303): **three triggers open a review, and none removes a lead by itself**: it fails twice as the quorum's reader (an error or invention that a plain reader or a test then catches); a challenger meets the bar and beats it head to head; or its pin is six months old or substantially changed, which asks one re-visit. **Only his ruling replaces a lead**, and a replaced lead goes back to the directory as a visitor with its record.

**The tenth visit, the second in the code field** (`GE-Workshop#476`, 2026-12-12). The subject was `check_forecasts.mjs`, and the prediction was written before the run: preferred on design, at least as accurate as the family.

- **He preferred the visitor, with no reason given.** The design half of the prediction held.
- **The visitor was less accurate.** Its first failing test passes on the unchanged script. Its sentence, "planned the migration for…", does not match `planned\s+for`. The family's test failed for its stated reason.
- **The fact read:** four mismatches and two false claims for the visitor, four mismatches and no false claim for the family.
- **The skill condition was met only on the third run.** `codebase-design` was skipped twice, and both runs are void and kept. Both packages then carried the same line: read every file in `visitors/` before answering.
- **By his bar, `codebase-design` and `tdd` cannot qualify.** The bar says never less accurate in all three. The amendment below counts them at one win and one loss.
- **His preference and the fact read have split on three visits.** The fact read and the test run caught this one, not the preference.

**Who judges a visit toward the lead bar, amended the same evening** (Composer, 2026-12-12, GE-KnowledgeCenter#303, ADR-414). The Workshop recorded it on the card with his words. His reason: he cannot judge the technical side, and he chose by the structure of the solution.

- **Evidence and a blind, independent strong reviewer judge every visit, in every chair.** There is no exception for visual work. It replaced a first amendment that covered technical fields only.
- **"Preferred" is the reviewer's blind answer to the design question.** The test run and the independent fact read still judge accuracy.
- **His own answer becomes a clarity note.** It is recorded and not counted toward the bar. The clause that he scores his own domains is superseded for the lead bar only.
- **Re-judged under it:** `GE-Workshop#455` is a win, because the reviewer agreed with him. `GE-Workshop#476` is a loss, because the reviewer preferred the family's proposal. `codebase-design` and `tdd` stand at one win and one loss, so they are out of the running.
- **Open:** the earlier visits (`GE-Workshop#428`, `#449`, `#451`) were judged by his preference. Re-judging them is open and is not done here.

**The four points of the direction are ruled** (ADR-414). No visitor meets the bar today. **Nothing on this page or in the directory makes any visitor a lead today.** A verdict of *worth jamming with* and a tier are not a lead.

## A visitor never reaches a service that holds credentials

**No visitor, skill or server is called against a service that holds credentials, controls access or acts on the house without asking first.** This is not a new rule: it applies the Composer's standing rule *ask before engineering around a login* (GE-Workshop#159) to visitors, whose tool-backed forms can write (a community server for a proxy manager can delete hosts; one for a monitoring tool gives full read and write). **A visit plan that would touch such a service says so before the run and waits for his yes**; the tool-gap study did not even search visitors for them (`chairs/tool-gaps.md`).

## What a visitor is, and what the standard guarantees

**A visitor so far has been a skill in the Agent Skills sense**: a folder with a `SKILL.md`, bound read-only into the box. Read on 2026-12-03 (agentskills.io, through a fetch agent): the format is *"a lightweight, open format"* that Anthropic originated and released, and the pages say the same skill works in Claude Code, OpenAI Codex and VS Code with Copilot; the repositories visited show plugin manifests for several clients side by side. **In the Composer's reading it is a standard by mass adoption, not by a body**, and the pages bear that out: no governance body is named, and the client list did not load. **So the shape is portable and the behaviour is not**: the standard states no version, no sandbox or trust rule, no normative path where clients look (VS Code reads `.agents/skills`, Playwright's installer writes `.claude/skills` by default), and marks `allowed-tools` experimental and variable.

**Three consequences the visit logic did not state:**

1. **A visit measures the instructions only.** All ten visits were of folders with no `scripts/` directory (`chairs/skill-directory.md`, column *Form*). **A skill whose value is its code cannot be judged in the read-only box**, and eleven of the twenty-two directory rows are of that kind.
2. **A visitor is not always a skill.** Playwright offers an MCP server, a CLI with skills, agent definitions and WebMCP, and the standard covers only the skills; the skill form there is a manual for a program the box cannot run (`GE-Workshop#440`).
3. **The pin is the estate's convention.** The standard gives no version, so a visit pins the commit and the hash of the files, and says so.

**Model-agnostic, as GE is built:** a folder of Markdown fits a role filled by any model, and how well a given model follows it is what each visit measures for the role it filled, not for the vendor's product.

## How results reach him

**Terse and executive, with issue numbers as the handles, and not an account of the process** (Composer, 2026-11-30, GE-Workshop#397). A visitor
that exposes results in an explanatory mode loses to a family that does not, even when its method is better; the fifth visitor's
first run said as much, and he reported that the detail of one version lost him to the point of redoing his brief. A jam's result,
and this directory's entries, are written for the reader who acts.

## The steps of a visit

1. **Ask the rule first.** Does the family have an established method to act on this work, and one to expose its results? If both
   exist, the answer is not a visit; *visited, not needed where the family has a method* is a known outcome and costs nothing.
2. **Pick a visitor from the directory** (`chairs/skill-directory.md`) **and read its form.** The tiers are his; *unvisited* is not a mark against it. **Only an instructions-only skill can be visited in the read-only box as it stands**; any other form says what the visit would and would not measure first.
3. **Write the prediction before the run**, on the tracker, with what would weaken the rule if it were wrong.
4. **Package the existing world first**, then the task; pin the task, the Library commit and the visitor's files by hash.
5. **Run it as an A/B** inside the box, blind to him, scored on his two scores; record the model and the cost of each run, and **have an independent reader check each draft's facts against the record** before the verdict is written.
6. **Report in his register**: terse, executive, issue numbers.
7. **Close the jam in an entry.** See below.

## What a jam ends in

**A jam is for learning, and it ends in a directory entry or in sharing back** (Composer, 2026-12-01, untraced). *Stay a visitor* and *join
the Library* are **the same choice in the end**: *"Know a visitor worth jamming with is the method knowledge worth keeping in
library."* So the entry is the knowledge, **worth jamming with, for a named kind of work**, or **visited, not needed where the
family has a method**, and **no skill content is copied into the Library**. **The third end is sharing back to the visitor's author**
what the jam showed; **no route for that exists yet and none is designed here.**

## What this page does not do

**It does not make the rule a gate.** The rule is his judgment about where help is worth its cost, and a family decides each time. It
does not say a visitor is correct or safe: a skill is unvetted instructions and runs only in the box (`GE-Workshop#397`). **It does
not claim the first three visits were predictions.** It does not design sharing back.

## What would test it

A sixth visit, predicted in writing before its run on a kind of work where the family has no method **and** the visitor's way of
exposing results is terse, which the nine did not isolate: the fifth visitor lost first on packaging and not on style, so the
interaction of the two is untested.
