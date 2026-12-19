---
type: Method
title: "Logic moves matrix: the five moves against the twelve chairs, filled only where a library page says so"
description: "A first matrix of the five logic moves in method/logic-moves.md against the twelve chairs. A cell is filled only where a library page names the chair for the move; a chair definition that only fits by reading is marked 'fits', and every other cell reads 'none found', not 'no'. Regenerated from the list when a move or a chair is added"
status: draft
serves: [Agile Facilitator, Content Designer, Product Owner]
card: none
generated: { by: agent:ge-knowledgecenter, at: 2026-12-18T18:45:00+01:00 }
sources:
  - resource: https://github.com/jkornobis/GE-KnowledgeCenter/blob/main/protocols/presentation-checklist.md
    title: "The pre-send gate, as this library holds it"
  - resource: https://github.com/jkornobis/GE-KnowledgeCenter/blob/main/chairs/the-twelve-chairs.md
    title: "The twelve chairs, as this library holds them"
  - resource: https://github.com/jkornobis/GE-KnowledgeCenter/blob/main/method/agile_auditor_catalog.md
    title: "The Agile Auditor's detection catalog, which names the breaches of two moves"
card: none
---

# Logic moves matrix

Audited 2026-12-19 against the two pages named in the list and the Agile Auditor's catalog, with the chair reference pages searched by wording.

Re-audit: 30 days — chosen short on purpose: the matrix is new and its empty cells are the work still to do.

## How to read it

- **Filled** means a named library page assigns the move to that chair.
- **Fits** means a chair definition holds a phrase that matches the move, read that way by this page's author. No page assigns it. The phrase is quoted below, and "half" or "partial" says how much of the move it covers.
- **None found** means the twelve chair definitions were read in full and the ten reference pages were searched by keyword, not read in full, and no supporting phrase appeared. It is not a "no": the chair may use the move, and the cell is open work.
- Regenerate this table from `method/logic-moves.md` when a move or a chair changes.

## The matrix

| Move | AF | AA | UXD | DE | AS | SE | QA | UR | SA | RE | CD | PO |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Determinable, or his | **filled** | **filled** (watches for breaches) | none found | none found | fits (half) | none found | none found | fits (half) | none found | none found | none found | none found |
| Admit, record, tell | **filled** | none found | none found | none found | none found | none found | none found | none found | none found | fits (admit, record; no chair holds "tell") | none found | none found |
| Recycle, never drop | none found | none found | none found | none found | none found | none found | none found | none found | fits | none found | none found | **filled** |
| Minimum Duet | **filled** | **filled** (watches for breaches) | fits | **filled** | none found | none found | fits (partial) | none found | none found | none found | none found | none found |
| Interpret what an utterance does | **filled** (discipline flagged unproven) | none found | none found | none found | none found | none found | none found | none found | none found | none found | none found | none found |

Key: AF Agile Facilitator · AA Agile Auditor · UXD UX Designer · DE Design Engineer · AS Accessibility Specialist · SE Software Engineer · QA QA Engineer · UR User Researcher · SA Software Architect · RE Reliability Engineer · CD Content Designer · PO Product Owner.

## What the matrix shows, and what it does not

Eight of sixty cells are filled and six more fit by reading. Two of the eight are the Agile Auditor's: `method/agile_auditor_catalog.md` lists "Minimum Duet violated" and "Determinable decision offered as a choice" among the patterns it fires on, so a library page names it as the chair that watches for a breach of each move. That is a watching role, not the carrying role the other cells name. The Design Engineer's filled cell rests on its definition in `chairs/the-twelve-chairs.md`: "Never plays solo — stricter than the general Minimum Duet, always paired with the UX Designer". The other forty-six cells read "none found", which is not "no": a chair may use the move without a page saying so.

The six fits, each with the phrase it rests on:

- **Determinable, Accessibility Specialist (half):** "state no criterion number or ratio without verifying it this session". It covers the "found by looking" half, not the hand-over to the Composer.
- **Determinable, User Researcher (half):** "Output: findings + options + sources — never a recommendation". It covers the "his to decide" half.
- **Admit, record, tell, Reliability Engineer:** "incident response with blameless postmortems". It covers admit and record; no chair holds "tell only when it moves a decision".
- **Recycle, Software Architect:** "surfaces them at natural pauses". It keeps open objectives alive; it does not record what a quorum left out.
- **Minimum Duet, UX Designer:** "self-triggers an Accessibility Specialist check before finalizing". A second voice before output.
- **Minimum Duet, QA Engineer (partial):** "self-certification is a protocol violation". It bars self-certifying, not every single-voice message.

The Agile Auditor was first proposed for Determinable from its definition and dropped, because a policing rule does not ask whether a question is determinable. The catalog page above later named it as the watcher of that breach, which is why the cell is filled as a watching role. The Agile Facilitator's "Interpret" discipline is flagged unproven in its own definition.

This matrix is the second pass after `method/logic-moves.md`, which names one source chair per move and left wider claims out. A strong reader proposed the fits from the definitions and reviewed this page; the Composer chose to record the source-backed cells by button in the 2026-12-19 session (untraced).

## Recommended (Composer to accept or decline)

- **Agile Facilitator** — read the other chair definitions against each move, fill the cells the pages support, and leave the rest "none found". Status: proposed.
