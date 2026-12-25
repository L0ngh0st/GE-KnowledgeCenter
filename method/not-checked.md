---
type: Method
title: "NOT CHECKED — the Workshop's exit code 2, defined once for a reader who asks how to know a check really ran (Reliability Engineer, QA Engineer, Agile Auditor)"
description: "What a check that could not look says and a reader must do: the Workshop's gate runner exits 0 for GREEN, 1 for RED and 2 for NOT CHECKED, where NOT CHECKED means nothing failed but a gate could not look or no gate ran, a real failure outranks it, and a run of gates that all need arguments is not green; the same code and words in the Library's screening and the outside-claims detector; and the three things a reader does on seeing it — never call the run green, name which check was blind, and not treat it as a failure either"
status: draft
card: none
serves: [Reliability Engineer, QA Engineer, Agile Auditor, Software Engineer, Agile Facilitator]
generated: { by: agent:ge-knowledgecenter, at: 2026-12-02T18:30:00+01:00 }
sources:
  - resource: https://raw.githubusercontent.com/L0ngh0st/GE-KnowledgeCenter/main/method/the-fourth-verdict.md
    title: "The fourth verdict, the idea this page applies to one runner: a classifier that can fail to look must be able to say so"
---

# NOT CHECKED

Written 2026-12-02 for `GE-KnowledgeCenter#284`, from a fresh reader's question *how do I know a check really ran?* The reader found
no page for it. The code and its rule are the Workshop's (`GE-Workshop#345`, PR `#353`, merged 2026-11-23); **this page holds the
reader's route to them and defines the word once.** Read from the runner's source on the Workshop's `main` on 2026-12-02, not run here.

## The three exit codes

The Workshop's gate runner (`scripts/gates.mjs`) runs its gates and classifies each one, then exits with one of three codes and prints a
`VERDICT:` line:

| Code | Verdict | Means |
|---|---|---|
| **0** | GREEN | Every gate that could run passed, **and at least one ran** |
| **1** | RED | A gate ran and found something |
| **2** | **NOT CHECKED** | Nothing is red, but **a gate could not look**, or **no gate ran at all** |

**Before 2026-11-23 the runner exited 0 whenever nothing was red**, so a run with a blind gate read as clean. That is the conflation
this code removes: *unknown is not failure*, and it is not success either.

## What the rule does with the awkward cases

- **A real failure outranks it.** A run with one RED gate and one blind gate is RED: a failure is not hidden by a gate that could not look.
- **A gate that needs arguments does not block GREEN**, since a bare run can never supply them and those gates run where their arguments
  exist. **But a run made only of such gates is NOT CHECKED**, not green: the Workshop's own review found that case exiting 0.
- **The list of states is closed the other way round.** Anything that is not a pass, a failure or *needs arguments* counts as NOT CHECKED,
  so a state added later can never read as green by default.

## The same word and code elsewhere in the estate

**Exit code 2 and the words *could not look* mean the same thing in the Library's own checks**: `check_screening.mjs` exits 2 when it has
no terms file or a surface does not answer, and says *not a clean result*; the outside-claims detector reports NOT CHECKED, exit 2, for a run
that read no page, so the 2026-11-15 case, *all tool pages verified* after reading none, cannot be green; and the publish command refuses
when either could not look. The idea they share is `method/the-fourth-verdict.md`.

## What a reader does on seeing it

1. **Never call the run green.** A NOT CHECKED run has not shown that nothing is wrong.
2. **Name which check was blind and why**, from the `VERDICT:` line and the gate's row, before acting on the result.
3. **Do not treat it as a failure either**: nothing found something. The repair is to make the check able to look, or to run it where it can.

## What this page does not do

**It does not define the Workshop's gates or change the code.** It does not say which gates are blind on a given day; that is the
runner's output. **It was read from the source, not run**, so a claim about a particular run belongs to that run's own output.

## What would test it

Give a fresh reader the question *how do I know a check really ran?* with only this library and see whether the answer names the three
codes and the three things to do. That run has not been made.
