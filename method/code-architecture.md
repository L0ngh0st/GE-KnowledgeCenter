---
type: Method
title: "Code architecture for the coding chairs — what the visitors on TDD, SOLID, layers and module design agree on, where they disagree, and who to call (Software Engineer, Software Architect, QA Engineer, Reliability Engineer)"
description: "The Composer's ask to strengthen the coding family on software architecture: four rules the read visitors share, the four forks where they contradict each other, each with a default, all four ruled by the Composer (an interface only when something varies; deep modules first; refactoring inside the loop, small and separate; seams first, delete nothing unasked), an address list of visitors to call for test-driven development, module design and layered architecture with their pinned commits and what was read, behaviour-driven development left open because only community listings were found, and the statement that an instance cannot certify its own ability, with a test on a real script of this library that would measure it"
status: draft
serves: [Software Engineer, Software Architect, QA Engineer, Reliability Engineer]
card: none
generated: { by: agent:ge-knowledgecenter, at: 2026-12-10T12:30:00+01:00 }
sources:
  - resource: https://github.com/mattpocock/skills
    title: "Engineering skills: tdd, codebase-design, improve-codebase-architecture, read in full on 2026-12-10"
  - resource: https://github.com/obra/superpowers
    title: "The test-driven-development skill, opening sections read on 2026-12-10"
  - resource: https://github.com/wshobson/agents
    title: "The architecture-patterns skill, read in full on 2026-12-10"
  - resource: https://github.com/ramziddin/solid-skills
    title: "The solid skill, opening sections read on 2026-12-10"
  - resource: https://cucumber.io/docs/bdd/
    title: "Cucumber's own pages on BDD, example mapping, Gherkin and the myths, read in full on 2026-12-13"
---

# Code architecture for the coding chairs

Audited 2026-12-10 by User Researcher against https://github.com/mattpocock/skills (**partial**; the Cucumber pages were read in full on 2026-12-13: six skill files read, four of them in full and two only in their opening sections; reference files beside them not read; nothing installed or run; no book or primary author's text was read, so what is said of TDD, SOLID or Clean Architecture is **what these skills say of them**).

Audited 2026-12-13 by User Researcher against https://cucumber.io/docs/bdd/ (four pages of the project read in full, for the BDD section only; no book; nothing installed or run).

Re-audit: 30 days — default, not measured (one repository changed this folder six days before the reading)

Written 2026-12-10 on the Composer's order: *study software architecture to enhance the coding family ... make sure you are also naturally capable of organizing code architecture; find if visitors specialised in that can help you build a common knowledge and an address list of them to call* (Composer, 2026-12-10, untraced).

## What they agree on

1. **A test checks behaviour through the public interface, never the inside.** A test that breaks on a refactor with unchanged behaviour is testing the wrong thing.
2. **Write the failing test first, and watch it fail for the right reason.** A test that has never failed has not shown it can catch anything.
3. **Dependencies come in from outside** (passed in, not created inside), so a test can swap a slow or external one.
4. **One vocabulary, taken from the domain.** Names in code and tests match the words the people who own the problem use.

## Where they disagree

| Fork | One side | The other side | Default: proposed, unless marked **ruled** |
|---|---|---|---|
| **Is refactoring inside the loop?** | *Red, green, refactor* (the `superpowers` and `solid` skills) | **No**: red then green only; refactoring belongs to review (Pocock's `tdd`) | **Ruled: inside, small and separate** (Composer, 2026-12-12, untraced). Tidy what the last test touched. Change code or tests, not both. Commit before. Larger restructuring waits for review |
| **When to add an interface** | **Every layer boundary** is crossed through an abstract one (`architecture-patterns`) | **Only when something varies**: *one adapter means a hypothetical seam, two a real one* (`codebase-design`) | **Ruled: only when something varies** (Composer, 2026-12-10, untraced). A test double counts as a second adapter only if the real one is slow or external |
| **How strict is test-first** | Code written before its test is **deleted** (`superpowers`) | **Agree the seams with the person first**, then test only there (Pocock) | **Ruled: seams first; delete nothing without asking** (Composer, 2026-12-12, untraced). Agree the seams under test with him, then test first at those seams. Code written ahead of its test is flagged, never silently deleted |
| **Small or deep modules** | Every class **one reason to change** (`solid`) | **Deep modules**: much behaviour behind a small interface; apply the *deletion test* to anything thin (`codebase-design`) | **Ruled: deep first; split when two reasons to change actually appear** (Composer, 2026-12-12, untraced) |

**The second fork matters most.** Applying layered architecture everywhere to a small script gives more files than behaviour; the deletion test (*if this module were deleted, would the complexity vanish, or reappear in every caller?*) is the cheapest guard this reading found.

## Who to call

All are **instructions only** (no `scripts/` folder in the folders listed), so the read-only box can hold them (`method/when-to-call-a-visitor.md`). **A visitor's accuracy is never taken on trust.** Repository stars and push dates were read through the GitHub API on 2026-12-10.

| Call it for | Visitor and address | Pinned | Repository | Read |
|---|---|---|---|---|
| **Designing a module's interface, finding what to restructure** | `codebase-design`, with `improve-codebase-architecture` (which writes a before/after report): https://github.com/mattpocock/skills, folder `skills/engineering` | `7739eaed7f8f`, `1429e4df7b36` | 344,012 stars, MIT, pushed 2026-12-10 | both in full |
| **Test-first on one change** | `tdd`, same repository | `3f599139104d` | as above | in full |
| **Test-first, strict** | `test-driven-development`: https://github.com/obra/superpowers | `5bf4e7801107` | 335,751 stars, MIT, pushed 2026-12-10 | opening sections |
| **Layered services, ports and adapters, domain model** | `architecture-patterns`: https://github.com/wshobson/agents, backend-development plugin | `0f73766f80b0` | 43,408 stars, MIT, pushed 2026-12-08 | in full |
| **SOLID and clean code in one file** | `solid`: https://github.com/ramziddin/solid-skills | `e1197ccbbc10` (2026-02-11) | 653 stars, **no licence**, pushed 2026-09-03 | opening sections |

Also listed, not read: `addyosmani/agent-skills` (`test-driven-development`, `api-and-interface-design`; MIT, 123,882 stars). **Stars measure attention, not correctness.**

**Behaviour-driven development** is covered from the Cucumber project's own pages, in the section further down (read 2026-12-13).

## Whether GE can do this without a visitor

**An instance cannot certify its own ability** (`method/evidence.md`); knowing the names TDD and SOLID shows nothing. **It can be measured**, and this library holds a fair subject: `check_okf.mjs`, then 263 lines, one of the scripts at the root, none of which had a test file (its tests were added on 2026-12-23, card #364).

**The test, written before any run.** Task: propose how to restructure `check_okf.mjs` so its rules can be tested, naming the seams and the first failing test. A: the coding family alone. B: the same family with `codebase-design` and `tdd` bound read-only. Blind scoring on the Composer's two scores, and an independent reader checking each proposal **against the script itself** (does the function it names exist, does the seam it proposes change behaviour). **Prediction:** the visitor wins on vocabulary and on naming a seam before a test; **a family that proposes layers and interfaces for a 263-line script has failed**, whichever arm it is.

## The test was run, 2026-12-10

The Workshop ran it (`GE-Workshop#455`) with one change from the card, under the Composer's rule that the judge matches the domain: he answered one blind design question, an independent reader checked each proposal against the script, and each proposed first test was run on the unchanged script.

| | Visitor (`codebase-design`, `tdd`) | Coding family alone |
|---|---|---|
| His design question | **preferred, lightly** | |
| First test fails for its stated reason | yes | yes |
| Mismatches with the script | 2 | 4 |
| Hidden behaviour changes · idle layers | **0 · 0** | 2 · 2, **failed by the card's own rule** |

**What it says about the capability question: this run's answer is no, on the small model it used.** The family alone added layers with nothing varying behind them, against its own opening sentence. **One script, one run each, one model**: a finding and not a rate. The visitor arm only skimmed the skills (search excerpts, apart from two of the `tdd` reference files), so what won is **the skills as skimmed**. **Eight defects of the script that neither proposal found** are carried to `GE-KnowledgeCenter#364`.

## A third voice: *Think Python*, third edition

The Composer gave this book on 2026-12-11 (Allen B. Downey, O'Reilly, 2024). The copy says all rights reserved, so it is not kept here. About 40 of its 328 pages were read: the preface and the method sections of four chapters. The notes are in the library's own words, with the book's printed page numbers. They quote nothing. It is a beginners' book, not a text on test-driven development or architecture. So it is a weak third voice.

- **A function is an interface plus an implementation** (p. 47). Refactoring changes the second and keeps the first. It may show that something was learned (p. 46).
- **A docstring says what the function does.** It also says what each parameter does, and its type (p. 48). A function that is hard to explain may have a bad interface.
- **Preconditions and postconditions split the blame** (p. 49). A broken precondition is the caller's bug. A broken postcondition, with the preconditions met, is the function's bug.
- **Grow code in small tested steps** (pp. 77–80). Compare against a known right answer. Use temporary prints as scaffolding, then remove them.
- **A test can sit in the docstring as an example** (pp. 99–100). Silence is a pass. A failure shows what was expected and what came back.
- **Prefer functions without side effects**, unless there is a compelling advantage (p. 214).
- **Prototype and patch, against design first** (pp. 215–218). Patching piles up special cases and is hard to trust. One insight into the problem's shape gave shorter, more reliable code. Making a problem more general can make it easier.

**On the forks.** The book's development plan puts refactoring last, inside the loop (p. 47). That is the side `tdd` rejects. But it is a development plan, not a test-first rule, so it does not decide the fork. It agrees with the ruled fork: structure is added where the problem shows it.

## A fourth voice: *Test-Driven Development with Python*, third edition

The Composer gave this book on 2026-12-11 (Harry Percival, O'Reilly, 2025). The copy says all rights reserved, so it is not kept here. About 35 of its 713 pages were read. They were the preface on TDD in the age of AI, the contents and chapter 4. Also one page of chapter 5, the opening of chapter 7 and all of chapter 27. The notes are in the library's own words, with printed page numbers, and quote nothing. It is the only one of the four voices that treats testing and architecture together.

**The process** (pp. 62–63). Write a test and watch it fail. Write minimal code until it passes. Then look for refactoring in the code, and then in the tests. Two rules apply: test behaviour, not implementation, and do not test constants. An outer loop, a failing test of what the user does, wraps an inner loop of unit tests.

**Refactoring** (pp. 56–59, 79). Checking which template was used still tests implementation. Ask what the user wants. Change the code or the tests when refactoring, not both. Keep refactoring and behaviour changes apart, and commit before a refactor. **Three strikes and refactor** (p. 79): copy once, and remove the duplication at the third copy, not before.

**Design** (pp. 115–117). The book rejects big design up front. A little thinking helps. Then write no code you do not need.

**A checklist for a good test** (p. 626, credited to Kent Beck and Kelly Sutton). Isolated, composable, deterministic, fast, writable, readable, behavioural, structure-agnostic, automated, specific, predictive, inspiring. It is the nearest thing found to a list a script could use. But most items are judgement, not a check.

**Speed and the pyramid** (pp. 627–631). The book's own "unit" tests used a real database, so they were integration tests all along. Such suites slow down as a project grows. One company's functional suite took at least twelve hours. A slow suite loses the flow state. The usual pyramid has many isolated unit tests, fewer integration tests and fewest end-to-end tests.

**Mocks** (p. 631). They make tests harder to read. They couple tests to implementation and impede refactoring. They can end up as mocks testing mocks. They are not forbidden, but they are not the main way to decouple from dependencies.

**The architectural answer** (pp. 632–636). Integration tests belong at the boundaries. The core of business rules needs none. Decouple the core from its dependencies behind interfaces, and swap fakes in at test time. This is ports and adapters, also called hexagonal, clean or onion architecture. They are all the same trick. A stricter form is a functional core with an imperative shell. It tests the core with no mocks or fakes. The book admits the cost: extra indirection adds complexity. **The hardest part is knowing when to switch.** The pain arrives gradually, so draw a line before it does. The book's example is ten seconds for a local run (p. 636). The number is only an example.

**Working with an assistant** (pp. xxvi–xxvii). The practices that limit an assistant's weaknesses look like TDD. They are small, well-defined pieces, stated success criteria, frequent checks and a human at the refactor step. The author finds an assistant writes tests well when a good first test exists to copy. It is weak at the design that the first test carries. On ambiguous requirements it loops. Small steps, with the requirement written as a test, bring it back. The author's line: stand by the code, whatever tools wrote it.

**Read later the same day, while the forge was down** (chapters 21 and 24, about 14 pages). They add four points.

- **Count tests by coupling** (pp. 500–503). A car factory has three car types, three engines and three colours. Testing every combination needs 27 tests. Painting depends on the car type but not on the engine. So test painting once per car type, not per engine. Ask which parts need to know about which.
- **A layer's tests should not repeat the layer below.** Writing view tests that redo the authentication tests is the same explosion in another form.
- **Mocks may check the implementation when it matters** (p. 504). If using one specific interface is itself a decision worth documenting, a mock can verify it. Then the implementation is the behaviour.
- **Work outside-in** (pp. 557–558). Start at what the user sees and move inward. Working inside-out guesses what the inner layers need. It can build parts more general than needed, with an interface that suits the part and not its callers. Outside-in lets each layer imagine the most convenient interface from the layer below.

**On the forks.** Refactoring is inside the loop here too (p. 62), the side `tdd` rejects. Two of the four voices put it inside, and two do not say. So the first fork stays a proposal. The book's *small design when necessary* agrees with the ruled fork: an interface only when something varies. It also admits that boundary interfaces cost something. It adds one thing the library had not stated: choose the red line while the tests are still fast.

## Ruled: a red line for test time

**Ruled by the Composer, 2026-12-12, traced as ADR-415 (GE-Workshop#482): every repository that has tests states, in its agent file, the time a test run must stay under.** Past that time, the next change is to the architecture, not another test.

- **The number is the repository owner's.** It is chosen while the run is still fast, because the pain arrives gradually and a line drawn late is drawn under pressure.
- **The book's example is ten seconds for a local run** (pp. 635–636). It is an example, not a default. The library sets no number for any repository.
- **It adds no gate.** The agent file carries the line, and a reader or a visitor can check the run against it by hand.
- **The Workshop recorded the ruling** as ADR-415. It set its own number, 30 seconds, in its Stack Key beside the gates. That number is the Workshop's, not a default for other repositories.

## Also given on 2026-12-12

Four more books arrived. Their notes sit on the pages they inform, so they are not repeated here.

- *Python for DevOps*: notes on `method/reliability-shape.md`.
- *Practical Python Data Wrangling and Data Quality*: notes on `method/research-shape.md`.
- *Causal Inference in Python*: notes on `method/build-measure-learn.md`.
- *Python in a Nutshell*, fourth edition (2023): a reference for Python 3.10 and 3.11. It was opened for its contents only and not read. It is a lookup to check a Python claim against, not a text to learn from.

## One practice from the Python reference

*Python in a Nutshell*, fourth edition, was opened at its testing chapter (pp. 514–515). It is a reference, and what follows is in the library's own words.

- **Never fix a bug before adding a unit test that would have shown it.** The authors recommend this without reservation. It is cheap insurance against the bug returning.
- **The order matters.** A failure found in system testing may reveal a gap in the unit tests. Strengthen the unit tests first, and see them fail. Then fix the code. Rerun the unit tests, then the system tests.
- **Test-driven development decides what a unit should do before how.** The book also names behaviour-driven development as a later step in that line. It does not teach it there.

**For this library.** The card for the gate script's defects asks for exactly this order: each defect reproduced by a failing test, then fixed.

## Behaviour-driven development, read from its own source (2026-12-13)

Card #378. Four pages of the Cucumber project were read in full: the BDD overview, example mapping, the Gherkin reference and the myths page. This is what they say, in the library's words. It is the project's own account, not a view on whether it is right.

**Three practices, in this order.**

- **Discovery.** People talk through concrete examples to agree what is expected. The page says to start here if BDD is new.
- **Formulation.** The agreed examples are written down so that both people and a program can read them. The language is Gherkin.
- **Automation.** Each example is connected to the system as a test. It fails first, because the behaviour is not built yet. Then the code is written to pass it.

**The order is the point.** The myths page names four mistakes. Doing the practices in any order is one. Automating scenarios after the code exists is another: the page calls that reasonable test automation, and says it is not BDD. Using the tool is a third. Having no real conversation is the fourth. Its ranking is that talking matters more than writing down, which matters more than automating.

**Example mapping** is a short conversation held before a story is built. A story goes on a yellow card. Each rule goes on a blue card under it. Each example goes on a green card under its rule. A question nobody can answer goes on a red card and the group moves on. The group stops when the scope is clear or time runs out. The page names no time limit and no list of attendees.

**Given, When, Then.** Given sets the starting context. When is an event or action. Then is the expected result. The reference recommends three to five steps per example. It asks for examples with no assumption about technology or screens, and puts the implementation detail in the step definitions. It says to keep a shared Background short and to keep scenarios few.

**What this means for the coding family.** These are readings, not rulings.

- **The first practice needs people.** An agent can write a scenario. The page says that without a real conversation first, it is not BDD. So an agent that writes scenarios alone is formulating without discovering.
- **Red cards fit the library's habit of asking one thing.** An open question is recorded, not guessed at.
- **It is a close cousin of the first-test habit above.** Automation is test-first at the level of a behaviour the team agreed on. The fork on seams, ruled on 2026-12-12, already says to agree the seams with the Composer first.
- **The Gherkin keywords are a form a script can check.** A scenario with no Then is a rule a check could run. So is one with over five steps. None is built or proposed here.

**Not read.** The pages do not say who attends a mapping session or how long it lasts. The BDD overview does not say what Given, When and Then are for. A book on BDD was not read. Nothing was installed or run.

## What this page does not do

It rules nothing itself: **all four forks are ruled by the Composer** until he chooses. It adds no row to `chairs/skill-directory.md` and gives no tier, which are his. It does not say any repository is correct.
