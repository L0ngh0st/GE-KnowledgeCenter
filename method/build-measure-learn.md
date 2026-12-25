---
type: Method
title: "Closing a Build-Measure-Learn loop on what is built — the card's third clause, three conditions for a loop, a guard against fitting, and the first two-turn case (Agile Facilitator, Agile Auditor, Product Owner, QA Engineer)"
description: "How the estate closes a loop on something already built: the card's missing third clause, we will know it worked when a measure reaches a bar, read on a date, written before the build; three conditions for a loop — a measure outside the model, a bar set before reading, and the Composer's label where intent and form diverge; a guard against fitting, that the figure which prompted a fix does not count as evidence for it; and the first deliberate case, two turns on the decision counter, where the measure was wrong and not the behaviour, with the number the fix produced explained as a consequence of its design — one rule, one loop, a finding and not a pattern"
status: draft
card: none
serves: [Agile Facilitator, Agile Auditor, Product Owner, QA Engineer, User Researcher]
generated: { by: agent:ge-knowledgecenter, at: 2026-12-01T14:00:00+01:00 }
sources:
  - resource: https://raw.githubusercontent.com/L0ngh0st/GE-KnowledgeCenter/main/method/when-to-call-a-visitor.md
    title: "When to call a visitor, whose rerun of the fifth visit is a second small case of the same guard"
---

# Closing a Build-Measure-Learn loop

Written 2026-12-01 for `GE-KnowledgeCenter#270`, on the Composer's order. The record is `GE-Workshop#351` (comments 7964 and 7971),
`#380` and its pull request `#382`, read on the forge before writing. **A proposal, from one case: whether it becomes a card shape
across the estate, and whether the Why diamond should read a loop's result as evidence, are the Composer's.**

## What the study found, and where the line breaks

A study the Composer asked for on 2026-11-25 read the estate against the Double Diamond, Lean UX and Agile:

- **Discover is strong.** The Grand Auditorium is the Double Diamond, with his ruled brief between the diamonds (`method/double-diamond.md`).
- **Build is strong.** A card holds one deliverable, passes two reads and closes in the log.
- **Measure checks outputs.** Every card's *Done when* is an output (*the script exists with a test*). Every card names its assumption
  and leaves it unmeasured.
- **Learn closed once**, in the pilot of 2026-11-14 and 15 (2 of 5 against a proxy's 13 of 13), and that result changed the plan.

**Why the line breaks at Measure.** The Library's own reference for the Agile Facilitator says *the Composer's judgment IS the
measurement* (`chairs/agile_facilitator_references.md`). Where the one reader who can say a result is wrong is a person with a
queue, the loop closes only when he is asked, and so rarely.

## The card's missing third clause

Lean UX writes a hypothesis in three parts: *we believe*, *we will build*, *we will know we are right when*. **The estate's cards
carry the first two and leave off the third.** The proposed clause, written **before** the build:

```text
We'll know it worked when <measure> reaches <bar>, read on <date>.
```

**Three words in it carry the weight.** *Measure* names something read outside the author's memory. *Bar* is a number or a state
fixed before anyone looks. *Date* is when it is read, so the loop has an end that does not depend on someone remembering.

## Three conditions for a loop

A loop is closed only if all three hold:

1. **A measure outside the model.** Something read from the record, a count, a timestamp, a transcript, and not the drafting
   model's impression of its own work. A model grading its own family's output confirms what it believes (`method/measuring-presentation.md`).
2. **A bar or baseline set before reading.** The pilot's bar was fixed before the answers were seen, and the harness prints the file's hash
   so a changed bar shows (`method/standing-measure.md`).
3. **The Composer's label where intent and form diverge.** A counter can read form and cannot read what he meant.

## A guard against fitting

**The success figure that prompted a fix does not count as evidence for it.** When a rule is corrected to match the case that revealed
the fault, the corrected rule agrees with that case by construction, and agreement proves nothing. **The honest test is data the fix has
not seen**, read on the date the third clause set.

## The first case: two turns on the decision counter

The rule: a ceiling of one decision per message (ruled 2026-11-10, ADR-404). The counter: `count_decisions.mjs`, over the four GEs'
transcripts on the tower, 1,512 messages from 2026-10-13 to 2026-11-25.

| Turn | What was done | What it showed |
|---|---|---|
| **Measure** | The counter run, split at the ruling | Over the ceiling: **6.0 %** before the ruling and **5.7 %** for the twelve days after. The ruling alone had not moved the rate |
| **Learn** | His label at the one point form cannot settle | 9 of the 18 overs were boxes of skill ratings he had started on 2026-11-20 (*now the tiers chair*). His label: **a batch he asked for**. **The measure was wrong, not the behaviour** |
| **Build again** | The third clause written first: the middle period should re-read at about 2.9 % | The counter learns a rating run: a box whose questions all offer the identical set of answers |
| **Measure again** | Re-read | **2.9 %**, as written. From 2026-11-23, 1.8 % (1 of 55), too few messages to call |

**Why the third turn needs the guard.** The 2.9 % was written down before the build, which is what the clause is for. **But it is
nine messages out of 314, and the build exempted those same nine boxes**: the signal was chosen after looking at the 29 over-ceiling
boxes on record, and all nine of the 2026-11-20 boxes share one answer scale and none of the other twenty does. If the build did what it was
designed to do, the re-read **could hardly have come out differently.** It confirms the arithmetic and the build, not that the rule is
now right. The pull request is honest
about what remains: the other nine overs of the period are unlabelled, and the loop turns again if he wants them labelled.

**What the case does show.** A measure can be wrong while the behaviour is fine, and only his label found it. A prediction written before
the build catches a miss that a figure read afterwards would have excused. **And the data after the fix is the only data that counts**:
the 55 messages since 23 November are too few to call, and the next read on a later date is the test.

## A second, smaller case

On `GE-Workshop#397` the fifth visitor lost on its first run and won on the rerun, and the rerun changed one condition, the package
(`method/when-to-call-a-visitor.md`). The same guard applies: the result that prompted the fix is the rerun's own condition, so the page
there claims the rule *not contradicted* by five visits and *tested* by two, and not confirmed.

## A voice on small numbers: *Causal Inference in Python*

The Composer gave this book on 2026-12-12 (Matheus Facure Alves, O'Reilly, 2023; all rights reserved, so the copy is not kept). Chapters 1 and 2 were read in part. The notes are in the library's own words, with page numbers, and quote nothing.

- **The fundamental problem** (p. 8). One unit cannot be seen both with and without the treatment. So the effect is never observed directly, and something must stand in for the missing side.
- **Association is not cause** (p. 8). A group that did something can differ from the rest in other ways. Larger businesses sell more and also run sales, so a sale seems to help more than it does.
- **Two steps** (p. 38). First identify what would show the effect, then estimate it from data. Random assignment is the strongest way to identify. A small sample then limits the estimate.
- **Uncertainty falls with the square root of the sample size** (p. 38). The book calls this the most dangerous equation to ignore.

**Chapter 2, read more fully** (pp. 31–37). Randomising who gets the treatment ties the assignment to a known random mechanism, such as a coin. The coin need not be fair. Then the treated and untreated groups are comparable, and a difference in outcome is attributed to the treatment. The book calls the randomised trial the benchmark. Even when one is not possible, ask what the perfect experiment would be. That question often shows how to get the answer another way.

**The perfect experiment for a visitor, as a benchmark.** Many different tasks, each with its two arms assigned by chance. Several independent scorers. The result read as an effect with its uncertainty. **What the visits have:** both arms run on the same task, labels shuffled and masked, and an independent fact read. **What they lack:** several tasks per skill, repeated runs, and more than one scorer. That is why every row says one run, one task, one scorer.

**Against this library's visits.** Each visit is one task, one run each and one scorer. That is a sample of one, so the standard error is large. **A result is a finding, never a rate**, and the pages say so. The guard against fitting also fits the book: the case that prompted a fix proves nothing for the fix.

## What this page does not do

**It does not make the clause mandatory or change any card.** One case on one rule is a finding, not a pattern, and the Composer
framed it so: the secret of the next major version is *partly here, ... and it may still be too early to build the full line*
(Composer, 2026-11-25, GE-KnowledgeCenter#270). **It does not
say which cards should carry the clause**, and it does not read loop results into the Why diamond, which is his open question.

## What would test it

Write the third clause on three cards before they are built, read each on its date, and see whether the loop closed without his
being asked. That has not been done: the decision counter is the only case, and its own clause was written after the first turn.
