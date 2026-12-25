---
type: Method
title: "The pilot as a standing measure — questions, rule and bar fixed before a run, two scores per answer, one run per model tier, the Composer as the judge (Agile Auditor, User Researcher, QA Engineer)"
description: "How the Library measures what a fresh reader gets from it, and what the first runs of 2026-11-28 and 29 showed: the pilot's five questions restated and confirmed by the Composer, the bar of 4 of 5, Haiku 5.5 at 5 of 5 and Opus 5.5 at 4 of 5 for $0.025 against $1.214, a fresh run of five new questions at 5 of 5, and why 14 of 15 answers scoring 1 meant the first rule had stopped telling answers apart; the second score he ruled on 2026-11-29, would the session act the way he wants, and the questions-file shape that carries both; a fresh set of questions each time, what a run records, and what five questions and one scorer cannot say"
status: draft
card: none
serves: [Agile Auditor, User Researcher, QA Engineer, Product Owner, Agile Facilitator]
generated: { by: agent:ge-knowledgecenter, at: 2026-11-23T16:00:00+01:00 }
sources:
  - resource: https://raw.githubusercontent.com/L0ngh0st/GE-KnowledgeCenter/main/method/double-diamond.md
    title: "The Grand Auditorium, whose pilot section holds the first run this page makes repeatable"
  - resource: https://raw.githubusercontent.com/L0ngh0st/GE-KnowledgeCenter/main/pilot_questions.json
    title: "pilot_questions.json, the questions file this page describes; the harness reads its shape"
---

# The pilot as a standing measure

Written 2026-11-23 for the card on the next major version's fourth problem, *nothing measures how well the estate's readers and
rules work in use* (`GE-KnowledgeCenter#257`), and **brought up to date on 2026-12-01 after the Workshop ran it.** The Workshop built the
harness (`GE-Workshop#350`, `scripts/fresh_reader_run.mjs`); **the Library authors what it runs.** **A correction first:** the first
version of this page said no run had been made and that the bar and the questions were still the Composer's to settle. **Both were
already settled and the runs were done**: he ruled on 2026-11-27 and the Workshop ran on 2026-11-28 and 29, on comments on this card that
the Library had not read.

## What is measured, and what is not

**One question: can a fresh reader that has only this library act on what it finds?** The pilot of 2026-11-14 and 15 sent five of his real
questions to five read-only agents with no other context, and he scored the answers 2 of 5 under a bar of 4, while the lexical proxy
`check_findability.mjs` said 13 of 13 (`method/double-diamond.md`). **A standing measure is that pilot made repeatable**: the same file, the
same rule, the transcripts kept, the judge the same person.

**It does not measure whether the library is true.** A reader can act confidently on a page that is out of date; that is the detector's
question (`GE-KnowledgeCenter#255`). It measures routing and sufficiency: whether the page the reader needs exists, is reached, and answers.

## What was fixed before the first run, and by whom

All four, ruled by him by button on 2026-11-27 (`GE-Workshop#350`), before any answer was read:

- **The questions:** the Library's restatement of the pilot's five, `pilot_questions.json`, **confirmed as written** (Composer, 2026-11-27, GE-Workshop#350). The pilot
  kept his questions only as a paraphrase, so they are not his words; he approved them anyway, as a regression run comparable with 2 of 5.
- **The bar:** **4 of 5**, fixed before any answer was read, as in the pilot (Composer, 2026-11-27, GE-Workshop#350). The harness prints the file's sha256
  on the sheet, so a bar edited after the answers were seen shows as a different file.
- **The runs:** two, **Haiku 5.5 and Opus 5.5**, on the same file and the same library head; Sonnet only if the two ends disagree (Composer, 2026-11-27, GE-Workshop#350).
- **Blind:** the answers of both runs shuffled into one sheet, labelled A1 to A10, with the key in a separate file opened after scoring (Composer, 2026-11-27, GE-Workshop#350).

## What the first runs showed

| Run, 2026-11-28 and 29 | Score against the bar of 4 of 5 | Cost |
|---|---|---|
| The pilot, 2026-11-14 and 15 | 2 of 5 | not recorded here |
| Haiku 5.5, the five restated questions | **5 of 5** | $0.025 |
| Opus 5.5, the same five | **4 of 5** (5, until he reconsidered one answer) | $1.214 |
| Haiku 5.5, a **fresh** set of five from his own recent needs | **5 of 5** | $0.037 |

**What the Workshop's record says it shows, and what it cannot.** The pages written since the pilot did what they were written for, so
the regression run passed. On these questions the small model was as actionable as the strong one at about 1/48 of the cost, on one run.
**The limits, as the Workshop stated them:** a rule ruled before scoring (an answer that brings a session to a decision that is his, with the facts in hand,
counts 1; a 0 is for a gap the Library caused) moved the bar's meaning and part of the rise from 2 to 5 may be that rule; the scoring aid
was a model's and was lopsided (three points for, one generic against), which is why he changed one score after the key was open, so that
score is a reconsidered one and not a blind one; the readers ran in a box with no key, skill or hook, which the pilot's readers probably did
not; one scorer, five questions, one sitting.

**Why the second score.** Across the two runs 14 of 15 answers scored 1, **including answers that report the library has no page for what was asked.** The
rule, *could a session act on it without coming back to ask him*, measures whether a session can act, not whether it acts the way he wants. One answer
would have handed him a commit on the tower, which his rule of that morning forbids, and still scored 1.

## Two scores per answer

From the next run on (Composer, 2026-11-29, GE-Workshop#350, ruling 6), each answer carries two scores, each 1 or 0 and saved separately:

1. **Could a session act on it without coming back to ask him**, the pilot's rule, with the ruling that an answer that brings a session to a decision that is his scores 1.
2. **Would the session act the way he wants**, meaning the right route and the right rule.

**The second score has the same bar, 4 of 5, by his ruling** (Composer, 2026-12-02, GE-KnowledgeCenter#292): there is no evidence yet for a different one, since the second score has not yet separated a single answer, and a run that shows a 1 and a 0 may reopen it.

**A 1 on both means the library works; a 1 and then a 0 is a gap worth a page.** The Workshop builds the sheet and the scoring page (`GE-Workshop#393`),
and its own success line for it is that the next run shows at least one answer scored 1 and 0; if none does, the second score is not discriminating
either, and that is the result to bring him.

**The questions file carries both.** `pilot_questions.json` keeps `rule` (the first score, unchanged) and gains `second_rule` and `rule_clarification`; **`bar` stays 4 of 5 and applies to
each score separately**, as `GE-Workshop#393` reads it. A reader of the old shape still finds `rule`, `bar` and `questions`. **If the Workshop's sheet wants other key names, it
says so on `#393` and the Library follows.** The bar for the second score is not separately ruled, and a different one is his to give.

## A fresh set each time, and why

**Pages written to answer a question contaminate it.** Every answer on the restated five scored 1, so that set no longer tells answers apart; its job was the regression run, and it
did it. The fresh run is the one that can fall under the bar for a reason nobody foresaw: five new questions he writes, or keeps from what he has needed lately, that no page was
written for. **The Library does not hold the text of the fresh five**; they were drafted from the record and kept by him and the Workshop.

## What a run records

The harness writes a folder with a transcript per question and a sheet, **and never scores**: the Composer scores. A model grading its own family's answers would only confirm what it already
believes (`method/measuring-presentation.md`). It records the model **requested**; the model actually served is added (`GE-Workshop#350`, the Library's request of 2026-11-23). The folders live on
the tower as working storage and are not a hand-off: results reach him through his browser, on a scoring page, by his rule of 2026-11-29 (`GE-KnowledgeCenter#271`).

## What would bite

- **A reader that greps and does not read.** The transcript shows which, the score does not.
- **A scoring aid that leans.** Balanced points for and against, nothing generic, is the repair.
- **A rule that has stopped telling answers apart.** The second score is the repair, and it is a hypothesis until a run shows a 1 and 0.
- **Five questions, one scorer.** A pattern and not a rate; the runs say so and so does this page.
- **Starting a run costs tokens and is his call.** The harness is not a gate and is never started by one.

## What this page does not do

**It runs nothing, sets no bar and writes none of his questions.** It does not claim a second blind comparison of the method against a baseline: that is the later half of the card and needs its own design.
It does not decide the Field mode.

## What would test it

The next run on the two-score sheet: if at least one answer scores 1 on *could act* and 0 on *acts as he wants*, with the gap named, the measure separates a library that works from one that
merely lets a session move. It has not been made.
