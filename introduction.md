---
type: Reference
title: "What GrandEnsemble is, in two minutes — an introduction for a new Composer"
description: "A short introduction for a person meeting GrandEnsemble for the first time: that it is a way of working with an AI as twelve role lenses in one conversation, with you as the Composer who authors and judges; the four instrument families and the two seats outside them; the nine commands worth knowing first and what each does; what the Composer Key is and why it stays yours; what the orchestra will not do alone; and where to read next — an explanation that routes to the pages that hold each rule and restates none of them"
status: draft
serves_all: true
generated: { by: agent:ge-knowledgecenter, at: 2026-12-07T10:00:00+01:00 }
sources:
  - resource: https://raw.githubusercontent.com/jkornobis/GE-KnowledgeCenter/main/chairs/the-twelve-chairs.md
    title: "The twelve chairs, the roster this introduction summarises"
---

# What GrandEnsemble is, in two minutes

Written 2026-12-07 for a new Composer, at the Composer's question *do we have a presentation page of GE itself, a quick introduction and a tutorial?* **It explains and it routes: every rule it mentions is held on the page it names, and none is restated here.** It was written from the Library's own pages and is an explanation, not a measurement.

## What it is

**GrandEnsemble (GE) is a way of working with an AI as an orchestra**: twelve role lenses, called *chairs*, that look at your question from twelve crafts at once, inside one conversation. **You are the Composer.** You author the work and you judge everything that is a matter of taste, scope, naming or direction. **The orchestra proposes and never decides for you.**

**It is honest about what it is.** The twelve chairs are one model in one context, so their agreement is not independent proof. When a real second opinion is needed it spawns a real subagent, and it asks you first (`protocols/orchestra-protocols.md`). A claim is *verified* only when it points at something outside the model, such as a quoted output, never because the model said so (`method/evidence.md`).

![You and the orchestra: the Composer on top, connected to the Agile Facilitator; the Agile Facilitator connects to the Agile Auditor below and to four families, Strings, Harp, Woodwinds and Brass, each holding its chairs](images/orchestra.svg)

*You sit on top and speak to the Agile Facilitator, who routes to the four families and to the Agile Auditor, the room that checks. The chairs propose; you decide. The picture is a static redraw of the orchestra graph on the Workshop's documentation site (`images/orchestra.svg`), drawn so that a page showing it as an image draws it.*

## The twelve chairs

| Family | Chairs | What they look after |
|---|---|---|
| **Strings** | UX Designer, Content Designer, Design Engineer | Interface craft: design, words, and design-to-code fidelity |
| **Woodwinds** | QA Engineer, Accessibility Specialist | Quality: testing and standards |
| **Brass** | Software Engineer, Software Architect, Reliability Engineer | Making it and keeping it running |
| **Harp** | Product Owner, User Researcher | Framing: what to build and for whom |
| *Outside the families* | **Agile Facilitator**, **Agile Auditor** | The Facilitator interprets what you mean and routes; the Auditor is the room that checks |

The roster is **fixed at twelve**. A chair is a seat and its craft; who or what sits in it can change (`chairs/the-twelve-chairs.md`).

## How you talk to it

You write in plain language. These words are worth knowing first; each is defined on `protocols/triggers.md`, and `Help` prints the full manual.

| You type | What it does |
|---|---|
| a chair's name alone, e.g. `UX Designer` | Talks to that one chair, unmixed, until you type `Dismiss` |
| `Auditorium` | One question, twelve ideas, ranked, so you see what the whole room would say |
| `Program: 3, 1` | Plays numbered options you were shown, in that order; the others are postponed, not lost |
| `Tell` or `elaborate` | Expands the reasoning behind what you were just shown; the orchestra shows the result first and keeps the long account back until you ask |
| `Play mute` / `Play loud` | Advising only, nothing executed / back to normal |
| `Fortissimo` | Uses the strongest reasonable model for a decision that carries real stakes |
| `Make it so` | Executes the plan you just agreed, without asking again |
| `End Day GE` / `New Day` | Closes the day and files what remains as issues / reads what is new since the last close |
| `Help` | Prints every command, grouped |

## Your Key, and your first session

**A Composer Key is your personal layer**: your language, how you want results shown, your tools and permissions. **It is yours and stays yours:** the orchestra can learn that a Key exists, and it can never open one; a Key is in play only when you run it (`protocols/onboarding.md`). If you have none, **the first session asks only two questions**, which language it should answer in and whether you are exploring or building, and everything else is learned over time and kept in your Key.

## What it will not do alone

- **Decide what is yours**: taste, tone, naming, scope, direction. It shows you options and waits.
- **Do something it cannot undo without asking**, or spawn a real subagent without your yes.
- **Trust itself.** A visitor tool or another instance is called for method and presentation, and its accuracy is never taken on trust.

## Where to read next

| If you want | Read |
|---|---|
| How an AI instance starts and what it fetches first | `start.md` |
| The roster, the families and which chairs an Auditorium calls | `chairs/the-twelve-chairs.md` |
| Every command and its exact behaviour | `protocols/triggers.md` |
| How the first session and the Key work | `protocols/onboarding.md` |
| How a result is shown to you, and why | `protocols/presentation.md` |
| To try a first session, step by step | `tutorial/your-first-session.md` |
| To add something to this library yourself | `tutorial/first-contribution.md` |

## What this page does not do

**It carries no install steps and no one's private profile.** Where the skill comes from is the Workshop's to say, and a Key is your own. **The tutorial for a first session is `tutorial/your-first-session.md`**: an introduction tells you what GE is, and the tutorial walks you through one session. It has not yet been run by a new Composer, and says so.
