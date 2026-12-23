---
type: Method
title: "Cutting scope into epic, story, task and subtask — what each is, what a script can check and what only judgement can (Product Owner, Agile Facilitator)"
description: "The Product Owner's shape for scope, from the Scrum Guide, the Agile Alliance's account of INVEST, a user-story guide and one tracker's own documentation: four levels of which Scrum itself names none, a story form that is not forced on technical work, a table of checks a script can run on parent links and required fields with the ones that only warn, the judgement no script has, how the levels map onto a tracker with parent and child items, and the splitting source that could not be read"
status: draft
serves: [Product Owner, Agile Facilitator, Software Architect, QA Engineer]
card: none
generated: { by: agent:ge-knowledgecenter, at: 2026-12-11T15:30:00+01:00 }
sources:
  - resource: https://scrumguides.org/scrum-guide.html
    title: "The Scrum Guide, text searched and passages read on 2026-12-11"
  - resource: https://agilealliance.org/glossary/invest/
    title: "Agile Alliance, INVEST, passages read on 2026-12-11"
  - resource: https://www.mountaingoatsoftware.com/agile/user-stories
    title: "Mountain Goat Software, user stories, passages read on 2026-12-11"
  - resource: https://www.openproject.org/docs/api/endpoints/work-packages/
    title: "OpenProject API, work packages, property tables read on 2026-12-11"
  - resource: https://www.openproject.org/docs/user-guide/work-packages/work-package-relations-hierarchies/
    title: "OpenProject, relations and hierarchies, read on 2026-12-11"
---

# Cutting scope: epic, story, task, subtask

Audited 2026-12-11 by User Researcher against https://scrumguides.org/scrum-guide.html (**partial**: passages of five pages found by search and read, not every page whole; the splitting guide by Humanizing Work refused the fetch and **was not read**; no tracker was installed, called or written to).

Re-audit: 90 days — default, not measured

Amended 2026-12-23 (the story check), with no source read again.

Written 2026-12-11 for `GE-KnowledgeCenter#380`, in the Composer's words: *organize work like a real project* (Composer, 2026-12-11, untraced). **The levels are a convention he may change; the checks are a proposal.**

## What the sources actually say

- **Scrum names none of the four levels.** Its text has *Product Backlog items*: ordered, in one backlog that is the single source of work, broken down in refinement until each can be done within one Sprint. In planning, developers often decompose them into *work items of one day or less*, **at their own discretion**. A **Definition of Done** applies to every increment. A search of the Guide finds no *epic*, *user story*, *subtask* or *story point*.
- **A story is for a conversation.** The common form is *As a [type of user], I need [something], so that [benefit]*; its source warns it **should not become a ritual**, and says some technical work is clearer as a technical item. A story that cannot be finished in a cycle is too large.
- **INVEST** judges a story: independent, negotiable, valuable, estimable, small, testable. It comes from Bill Wake's 2003 article, which also proposed **SMART** for tasks: specific, measurable, achievable, relevant, time-boxed.

## The shape

| Level | It is | It carries |
|---|---|---|
| **Epic** | An outcome too big for one cycle | Why, **the measure that would show it worked**, **the user** when its stories share one, and a **Definition of Done** for criteria they all share |
| **Story** | One thing a person can then do, usable on its own | What, and why and who **unless inherited from the epic** (or marked *technical*), and **its own acceptance criteria** |
| **Task** | One piece of work a story needs | What is done when it is done; about a day or less |
| **Subtask** | A step inside a task | A checklist line; its own item only if someone else does it |

**Cut a story vertically**, so each part works alone; a cut by layer (screen, then service, then data) leaves nothing usable until the end. The ways to split are the unread source's subject.

## What a script can check

| Check | Fails or warns |
|---|---|
| Every story has an epic as parent; every task has a story as parent | fails |
| No orphan: no task without a parent | fails |
| An epic states its measure | fails |
| A story has at least one acceptance criterion of its own, beyond the epic's Definition of Done | fails |
| A story has a what, and a why and a user each stated on it **or inherited from its epic, when that epic states it**, **or** is marked technical | fails |
| No open child under a closed parent | fails |
| A task estimated over one day | warns |
| A story open longer than the agreed cycle | warns, **once a cycle length exists** |

**A story may inherit its why from its epic** (Composer, 2026-12-17, untraced). A run on the next major version's plan failed 38 of its 47 stories on this check (`GE-Workshop#488`). Their why was their epic's, so the check failed honest work. **An epic with no why passes nothing down.** The amended check has not been run. The account is on `GE-KnowledgeCenter#455`.

**What no script can say:** whether a story is valuable, independent or negotiable, whether the cut is good, and what comes first (`method/ranking.md`). **A check that fails on honest work is removed or relaxed.**

## Mapping onto a tracker, with one as the example

Read from OpenProject's documentation: work items have a **type** (types are configurable), **parent and child** links that form a hierarchy, and separate **relations** (follows, blocks, related to). In the API, `subject` and `type` are required, `parent` can be written and `children` read, a parent's dates and estimates are **derived from its children**, extra fields are custom fields named by number and read from a schema, and writes use a `lockVersion`. **No acceptance-criteria property appears** in the API page, so criteria would live in the description under a fixed heading or in a custom field, and a script must know which. **Not read:** which types an installed instance has, and anything about a running one.

## The first trial, by hand, 2026-12-11

The epic *each chair has a shape and checks* was written in this shape (`GE-KnowledgeCenter#383`) and the checks run by hand. **Parent links, measure and criteria passed. One check failed on honest work: *a story has who, what and why, or is marked technical***: the *who* was the same person in all twelve stories, so the story form became ritual. **The cycle check could not run**: no cycle length exists. **Both changes were then made, on the Composer's choice** (Composer, 2026-12-11, untraced): an epic names its user once and stories inherit it, and criteria shared by every story go in the epic's Definition of Done. **Not re-tested by hand** on a second epic; the later run on the version plan, above, is reported here for the story check only. One epic, written by the author of the shape, so it is a weak test.

## The first test

Write **one real epic** in this shape, in whatever tracker is chosen, and run the checks by hand before anyone scripts them. **Count which checks fail on honest work.** Not decided here: the cycle length, whether subtasks are items at all, and who runs the checks.
