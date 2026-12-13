---
type: Method
title: "Closing a session — what must be written down before a transcript is thrown away, in order, and where each step is defined (Agile Facilitator, Agile Auditor, Product Owner)"
description: "The route for closing and archiving a session, in the order a session does it: test what the transcript holds that is written nowhere, checkpoint, send each piece of work to the record it belongs in, turn what remains into one card per deliverable, send what is for his hands through his browser, trace each decision where the record lives, reconcile everything named against the trackers, read the trackers before stating any state, and end the turn on the close; each step names the page that defines it and restates none of them"
status: draft
card: none
serves: [Agile Facilitator, Agile Auditor, Product Owner, Software Engineer, Reliability Engineer]
generated: { by: agent:ge-knowledgecenter, at: 2026-12-02T19:00:00+01:00 }
sources:
  - resource: https://raw.githubusercontent.com/jkornobis/GE-KnowledgeCenter/main/protocols/triggers.md
    title: "The typed triggers, whose Checkpoint and End Day GE sections this page routes to and does not restate"
---

# Closing a session

Written 2026-12-02 for `GE-KnowledgeCenter#282`, from a fresh reader's question *how do I check a session before archiving it?* The reader
reported that the Library had no page for it, though every step existed in one place or another. **This page is the route and nothing else:
each step names where it is defined, and none is restated here**, because a rule stated in two places has two authors.

## The test, before any step

**If throwing the transcript away would lose something, that something was never written down** (the repository's floor, `CLAUDE.md`
section 5). The steps below are how a session makes that sentence true. A session that cannot name what the transcript holds that is written
nowhere has not yet looked.

## The steps, in order

| # | Do | Defined at |
|---|---|---|
| 1 | **Checkpoint the session**: append an entry to the journal, which also fires on its own when a task or a subject closes. A closed subject is closed by a **new entry that supersedes the earlier ones and names them, never by editing them** | `protocols/triggers.md`, *Checkpoint the session* and *End Day GE*; `protocols/session_journal.md` |
| 2 | **Send each piece of work to the record it belongs in**: a page, a commit, a pull request, and the push, which is the deployment. Publication to the public copy is the Workshop's command, not a hand push | the floor, sections 4 and 5; `protocols/library-conventions.md` |
| 3 | **Turn what remains into issues**, on the tracker of the repository each item belongs to, **one card per deliverable or decision**, linking the record that holds its reasoning and never paraphrasing it. A deferral with no issue is a drop | `protocols/triggers.md`, *End Day GE*, steps 3 to 6; the floor, section 5 (*atomic by default*) |
| 4 | **Send what is for his hands through his browser**: a forge link, a page served from the tower or an artifact, never a path on the tower, whose folders are working storage. A task for his hands is written as a Use Case | `method/hand-task-use-case.md` |
| 5 | **Trace each decision where the record lives**, with its address: the Workshop holds the ADR log, and a ruling the Library records ends in `(Composer, <date>, <address>)` | the floor, section 5; `method/tracing-a-ruling.md` |
| 6 | **Run the no-loss check last**: reconcile everything named this session against every tracker, and file what has no home. An unverified *not filing* is a loss, not a decision | `protocols/triggers.md`, *End Day GE*, step 7 |
| 7 | **Before stating what is still open, still his, or not yet done, read the trackers, not your own log**: the open list, bodies and comments both; a card with a comment newer than your last has changed under you | `method/reading-a-tracker.md` |
| 8 | **End the turn on the close and offer nothing after it** | `protocols/endings.md` |

**Step 7 is the one sessions skip**, because the state feels known. A session that carried a *still his* line forward from its own log told the
Composer for eight days that a run was still to be made when the Workshop had made it (`SESSION_LOG.md`, 2026-12-01). The log is a record of
what was true when it was written, and the tracker is the record of what is true now.

## What this page does not do

**It restates no step and adds no rule.** It does not define the journal's format, the screening that a public batch needs before it is
published (`method/screening.md`), or what a given repository's floor adds: a repository that leads its own floor may require more, and its floor
says so. **It does not say how long a session may run before it closes**, which is the Composer's.

## What would test it

Give a fresh reader the question *how do I check a session before it is archived?* with only this library: the answer should name the test,
the order, and the page for each step. That run has not been made.
