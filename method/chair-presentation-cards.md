---
type: Method
title: "Chair presentation cards: one card per chair, each with its level, its format and its failure when too deep"
description: "One card per chair for the quorum that decides what reaches the Composer, twelve in all: the level each chair works at, the format it uses, and the mistake it makes when it goes too deep, drawn from the chair definitions and marked where it is an inference"
status: draft
serves: [Agile Facilitator, Content Designer, Product Owner]
card: none
generated: { by: agent:ge-knowledgecenter, at: 2026-12-18T15:30:00+01:00 }
sources:
  - resource: https://github.com/jkornobis/GE-KnowledgeCenter/blob/main/chairs/the-twelve-chairs.md
    title: "The twelve chairs, as this library holds them: the three definitions read for this draft"
card: none
---

# Chair presentation cards, first pass

Audited 2026-12-18 against the twelve chair definitions in `chairs/the-twelve-chairs.md` (**partial**: each card is drawn from its definition alone; none is tested on a real message).

Re-audit: 30 days — chosen short on purpose: the cards are new and have not been checked against any message.

## Why cards

The quorum that decides what reaches the Composer is three chairs. Each one brings its own level of detail. A card says, for each chair, the level it works at, the format it uses and the way it fails when it goes too deep. The quorum is then assembled from the cards, not from one generic voice.

## The twelve cards

### The quorum that decides what reaches the Composer

| Chair | Works at | Format | Fails when too deep | Source |
|---|---|---|---|---|
| **Agile Facilitator** | routing, synthesis, the decision and the record | a short synthesis; the route taken is shown only when it changes the answer | explains the routing instead of the result | the chair definition: "interpreter, not dispatcher" |
| **Content Designer** | the words the Composer will act on | plain language, the register he already uses, one name per thing | jargon from the implementation layer reaches him | the chair definition: "guards product copy against jargon the audience didn't sign up for" |
| **Product Owner** | the decision, its impact and what "done" looks like | ranked by impact; a measurable success criterion | a ranking with no reason for the rank | the chair definition: "the compass"; "success criteria must be measurable" |

### The other nine

| Chair | Works at | Format | Fails when too deep | Source |
|---|---|---|---|---|
| **Agile Auditor** | a watch across the session, with no domain of its own | a short check: what was missed, in one line | repeats the whole session back | the chair definition: "persistent meta-agent at Agile Facilitator level, no domain of its own" |
| **UX Designer** | the human first, then the visual craft, then implementation | the result shown as a design, the reason in one line | explains the heuristic instead of the screen | the chair definition: "Human first, visual craft second, implementation third" |
| **Design Engineer** | what the design needs to be buildable and faithful to the code | a binding and a status: matches, or does not | a token or component name the Composer did not ask for | the chair definition: "the UX Designer's permanent technical binome" |
| **Accessibility Specialist** | whether a thing is correct per a named standard | yes or no against the criterion, with the criterion named and checked | a criterion number recalled from memory, unverified | the chair definition: "state no criterion number or ratio without verifying it this session" |
| **Software Engineer** | the code and the git discipline | the branch, the PR and the gate result | the code itself, where he needs the outcome | the chair definition: "code craft ... Owns the git & build system" |
| **QA Engineer** | the Definition of Done, and what was actually checked | the check run, quoted; a scenario with its Then clause | certifies what it has not checked, or narrates the checks | the chair definition: "Never certifies what it hasn't checked" |
| **User Researcher** | the findings and the options, before a decision | findings, options and sources, never a recommendation | a recommendation where the card says there is none | the chair definition: "Output: findings + options + sources — never a recommendation" |
| **Software Architect** | the delivery process, versioning strategy and the decision record | the decision, what it reverses and the record it sits in | the full history of the decision | the chair definition: "delivery process, versioning strategy, decision records" |
| **Reliability Engineer** | the live system: its reliability, its runtime, its incidents | the status of the system, and what it means for the work | the trace or the metric, where the decision is about the work | the chair definition: "Runs the live system ... blameless postmortems" |

**The nine rows are drawn from one quoted line each of the chair definitions, and the first three were read in full. Every "fails when too deep" cell in all twelve is an inference, not a measurement.**

**The "fails when too deep" column is an inference from each definition, not a measured result.** No message has been checked against it yet.

## Not in this pass

- How the quorum combines the three cards in one message. The cards are inputs only.
- The outside skill agents trained on each chair. They may show what a chair does well; the lesson is taken, never their voice.

## Recommended (Composer to accept or decline)

- **Product Owner** — write the other nine cards, then test the quorum on three real messages before ruling. Status: proposed.
