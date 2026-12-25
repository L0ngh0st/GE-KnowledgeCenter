---
type: Protocol
title: "How a turn ends — the six endings of behaviour 9 (Agile Facilitator, Content Designer)"
description: "The closed list of ways a turn may end: an irreversible action to authorize, a question, a stated doubt, the Composer's task list, a Definition of Use Case, and since 2026-09-30 the day is closed; why the list is closed, and which turns the question-box gate lets end in plain text"
status: draft
serves_all: true
generated: { by: agent:ge-knowledgecenter, at: 2026-09-30T18:30:00+02:00 }
---

# How a turn ends — the six endings of behaviour 9

**Behaviour 9 of the skill had no page until 2026-09-30.** The skill marked it *orphan*, and it was
the one behaviour whose text lived nowhere else. This is that page.

## The six

A turn ends on **one** of these, and on nothing else, apart from the plain-text turns listed further
down that he has ruled the gate lets through:

1. **An irreversible action to authorize.** Something that cannot be undone waits for his yes.
2. **A question.** One thing he must decide, with the recommendation first.
3. **A stated doubt.** What the instance does not know, said plainly, rather than covered.
4. **The Composer's task list.** What only his hands can do, written as a Use Case
   (`method/hand-task-use-case.md`).
5. **A Definition of Use Case.** The shape of a thing to build, put to him before it is built.
6. **The day is closed** (the Composer, 2026-09-30, `#171`). The turn that completes `End Day GE`
   states the close and offers nothing after it.

**Why the list is closed.** An ending outside it is how a turn drifts: a summary nobody asked for, a
menu of possible next steps, a closing pleasantry. **Adding to the list is the Composer's ruling,
never an instance's.** The sixth arrived that way: the skill said *"never a sixth"*, and he amended it.

## When a question box is noise (the Composer, 2026-12-24)

After judging ten real question boxes, he ruled three things (`GE-Workshop#325`, `#497` here):

1. **While something is still running, a box is always in the way.** A background command or an
   agent not yet back: the turn says what is running and ends. **A ranked table sent then carries no
   buttons either**; they come when the work is back.
2. **A box whose recommendation is to wait is noise.** If waiting is the advice, say so in text.
3. **A box never offers a bare *stop here*.** It opens a new task, or it offers to checkpoint and
   end the day. **When he says *stop*, that means: checkpoint the session and check that the status
   of the work is up to date.**

**An irreversible action is never a reason to break rule 1**: it is not done while work runs, and it
is put to him once the work is back.

**Where a box is noise, the turn ends in plain text**, as the waiting turn below does: he ruled that
exemption, and rule 1 puts every turn with work still running under it. Rules 2 and 3 are about what
a box may contain. **No seventh ending is added.**

**The hour from which *checkpoint and end the day* is offered is 20:00**, the one the End Day
suggestion already uses at his request (`protocols/triggers.md`); he has not ruled it separately for
the box. The Workshop's hooks enforce the three rules only where they are
installed; **anywhere else, they hold because the instance reads them here.**

## Why the sixth exists

`End Day GE` exists to end the day. A question box after it, *"is there anything else?"*, has no
honest option except *stop*, which the close has already said, **so the step after the close reopens
the day it closed.** The Composer: *"Why GE still purpose something after End Day, I think it's
missing a guard rule."* It is the same argument as his 2026-09-17 ruling that took the estate-wide read
out of End Day: **a step meant to close the day must not be the one reopening it.**

**End Day only.** `Checkpoint the session` records state, and the work goes on, so a next step is
still honest after it (the checkpoint that follows a typed *stop* is the exception, below). The exemption rests on one property, *this turn ends the day*, and only End
Day has it.

## How the gate recognises it

**The End Day chapter each instance appends to its own `SESSION_LOG.md` carries `End Day GE` in its
heading.** Every instance writes that chapter, so the fact is the same on all four. It is a fact about
the turn, not a judgement. The alternative, an `End Day` handoff file, is written by one instance
only, and would recognise one close in four.

Each exemption is logged, as for the other exemptions, so misuse is visible to whoever audits the
ledger. **A ranked table still owes its buttons** (unless something is still running): if End Day renders
its table in the chat, that turn ends on a question, and the exemption applies to the closing turn
that carries none.

## Turns the gate lets end in plain text

A question-box gate recognises a tool call, so these endings need it to stand aside. That is recorded
at the gate's end, one exemption at a time:

- **a Use Case** (ending 4), `#216`;
- **the first message of a session**, which asks for the Key and nothing more;
- **the turn after he has said *stop***, which checkpoints and reports status (since 2026-12-24 a box
  no longer offers *stop here*);
- **a waiting turn**, where nothing is his to decide, including any turn while work is still running;
- **the day is closed** (ending 6).

The last four were ruled together on 2026-09-27 and 2026-09-30, from the gate's own ledgers (`#171`);
their wording was brought to the ruling of 2026-12-24. The Workshop's gate recognises the two
entries that widened, a typed *stop* (`his-stop`) and work still running (`still-running`), as read in
its code on 2026-12-25.

## A watch wakes the session only when something arrives (2026-10-02)

**Every wake is a turn, and every turn costs the Composer a message.** A watch that expires on a
timer and is restarted (a monitor capped at 30 minutes, then re-armed) wakes the session on each
expiry, so a quiet afternoon becomes a column of *"re-armed, nothing new"*. He saw one and called the
watch broken. The watch worked; **the restarting was the fault**, measured on two instances.

**So a watch is started as a background command that ends at its first event**, wakes the session
once with that event, and is started again after it is handled. **Silence then costs nothing, inside
the limit below**: no timer, no restart, no turn. A watch that keeps a marker on disk reports what arrived between one
wake and the next start, so nothing is lost in the gap.

⚠️ **Stop the watch only after it has saved its marker, never at the moment it prints.** The first
version stopped it on the printed line, before the save, and the next start reported the same event
again: a loop, caught on the first real event (2026-10-02). It had been "proven" with a stand-in that
had no marker, and **a proof with a stand-in is only as good as its resemblance to the real thing.**
The fixed version waits for the marker file to change before stopping. On the real watch, the event
was caught once, and the next start stayed silent.

**The one-shot watch does expire, and the limit is part of the rule (2026-10-27, reported by
GE-Workshop on `#208` from its own `#257`; not measured here).** The harness stops a background command
at **30 minutes by default and at two hours at most**. So *silence costs nothing* holds only inside
that window. After it, an open session is quiet until it is next armed, and the bell still reaches a
fresh session when the Composer posts.

**A ruling of 2026-10-09 told a session to start the watch again at the two-hour stop and report
nothing; the Composer reversed it on 2026-10-12** (as GE-Workshop reports it). The reminder now arms
once, goes quiet at the stop, and says so in one line. **So the sentence above holds: the restarting
was the fault.** The stated cost of the reversed ruling is why: an idle open session would wake every
two hours.

This is the waiting-turn ending above, prevented at its source rather than exempted at the gate.
The estate's startup reminder carries it since GE-Workshop PR #246 (GE-Workshop #245).

## Related

- `method/ranking.md`: a ranked table is always followed by buttons, except while work is running.
- `method/hand-task-use-case.md`: ending 4, and why the question box never carries content.
- `protocols/session_journal.md`: the chapter the sixth ending is recognised by.
