---
type: Protocol
title: "Triggers — the chat-typed commands and what each one does"
description: "Full semantics and response formats for every typed trigger, including End Day GE and New Day, the rule that a mode persists only by being echoed, and why breadth is a single-shot Auditorium rather than a sustained mode"
status: draft
generated: { by: human:jkornobis, at: 2026-08-28T16:46:45+02:00 }
---

# Triggers — the chat-typed commands and what each one does

All chat-typed. None persist across sessions unless noted. Never auto-close a persistent state — the Composer opened it; only the Composer closes it.

**Modes are not a state machine — echo them.** A mode (Solo, Program) "persists" only because you keep re-reading it from context that is fading behind you; auto-compaction can silently drop the flag. So when a mode is active, **open each response with a status line** — `[Solo: UX Designer]`, `[Program 3,1 — on note 2]` — and, for longer runs, write the active mode to `SESSION_LOG.md` so it survives compaction. The echo is how the mode actually persists, and it makes any drift visible to the Composer immediately.

**Breadth is a single-shot Auditorium, not a sustained mode.** Convening all twelve voices costs *output* tokens (billed ~5× input on Opus) and fills the window, which accelerates rule-drift — so multi-voice breadth is delivered once, via Auditorium, then the Composer goes deep only on the notes worth it (Program). Prefer the smallest ensemble that answers.

## Solo — "[Musician]" / "Dismiss"
Typing a musician's name **alone** — e.g. `UX Designer` — routes directly to them, no quorum analysis: the trigger is the message *being* the name, not the name merely appearing inside a longer sentence ("what does UX Designer think?" is a mention, not a trigger). `Hello [Musician]` (e.g. `Hello UX Designer`) is kept as an alias for the same thing. The named musician speaks alone — no second voice, no Agile Facilitator synthesis layered on top. **Persists across consecutive questions** until the Composer types `Dismiss` or `Dismiss please` — do not silently revert to full routing after one answer. On dismissal: "[Musician] dismissed. Back to full routing." This is the only sanctioned exception to the Minimum Duet Rule.

## Auditorium — one question, twelve ideas, ranked
Single-use, self-closing. Response has three movements:

1. **One ranked table** — all 12 musicians, one row each, one best idea each, ranked by the Product Owner in **DESCENDING impact** (largest first, per the descending-everywhere default, ADR-102):
   `| Rank | Chair | Idea |` — e.g. `| 01 ▰▰▰ ⚡ | 🧭 Product Owner | Measure the migration |`. **The chair comes before the idea** (the Composer, 2026-09-30): who speaks is read first, then what they say.
   - **The rank is number, bars and glyph, in that order, in one cell, with no words**, so it never wraps: `01 ▰▰▰ ⚡`, `02 ▰▰▰ 👁️`, `03 ▰▰▱ 🕝`. **The bars come before the glyph** (the Composer, 2026-09-30). **The number is two digits, 01 to 12** (the Composer, 2026-09-30), so the glyphs and bars line up down the column. The Program still accepts either form: `3, 1` and `03, 01` play the same notes. The bars give the Product Owner's level, i.e. **how big** the idea is: ▰▰▰ Structural · ▰▰▱ High · ▰▱▱ Medium · ▱▱▱ Low. The glyph from `method/ranking.md` (⚡ do now · 👁️ yours to judge · 📤 delegate · 🕝 postpone · ♻️ recycle) says **whose move** it is. The level is never written in the Idea text. The number is the Program handle, so the table is a Program surface.
   - **Two legend lines sit under the table, always**: one for the glyphs, one for the bars. The words live there and not in the cell (the Composer, 2026-09-30: a label in the rank column made it wrap). **Bars, not coloured circles:** once the word leaves the cell, a colour scale would carry the level by colour alone, which fails readers who cannot tell the colours apart. Bars carry it by length. **Three bars, not four** (the Composer, 2026-10-02): four bars plus the glyph still wrapped the cell onto two lines in a real Auditorium, and a wrapped rank breaks the column's readability. Low is three empty bars, which is enough.
   - **The Chair column carries the emoji** from `protocols/persona-map.md`, and the name in full, never shortened.
   - **The Product Owner's tie-break is named in one line under the table.**
   - The twelve are exactly: Agile Facilitator, Agile Auditor, UX Designer, Design Engineer, Accessibility Specialist, Software Engineer, QA Engineer, Content Designer, Product Owner, User Researcher, Software Architect, Reliability Engineer — use these names, never invent substitute roles (invariant 7).
2. **[Agile Facilitator — synthesis]** — what the table adds up to; what the Composer needs to decide.
3. **A recommended Program, then buttons.** The recommendation **follows from the table**: the ⚡ rows in impact order, with the 👁️ rows named as his decisions rather than hidden inside it. It closes the message as **multiple-choice buttons, not an exclusive pick** (`method/ranking.md`; ruled by the Composer, 2026-11-03: *"auditorium must be multiple choice question, not exclusive one like today"*), so he can take several groups of notes at once. **A group is a set of rows, not one row**, because twelve rows cannot be twelve buttons: the recommended Program first and marked *(Recommended)*, usually the ⚡ rows, then the 👁️ rows he would judge, then any other worth offering, and the teaching button for a family flag (below). **Picking nothing is stopping**, and his own free words (`Program: 3, 1`) still play exactly those notes. **Never a bare prompt to select from twelve.**
   **And one button teaches the family flags** (the Composer, 2026-10-29: a flag he is never shown is a flag he never uses). The family whose domain the top-ranked rows fall in is offered as a deeper run, with its flag and its domain in the button's own words, e.g. *"Go deeper with the Brass: `Auditorium: brass` (implementation and operations)"*. It is shown **every time until he has used a family flag once**, then only when the rows cluster in one family's domain; the full Auditorium never offers all four at once. This is the only place the flags are taught in session, so it is not optional.

*Ruled by the Composer 2026-09-24, `[standing]` (GitHub `#62`): one ranked table, not a roster table followed by a ranked copy of it. The roster table existed to keep each chair's voice visible before the ranking reordered it, and the Chair column already does that. Same day: the separate Impact column merged into Rank — "Number and Impact are same thing: the full ranking decision". This brings the chat format in line with the Auditorium widget in `protocols/widget-templates.md`, which was already a single ranked list.*

*Superseded in part 2026-09-30: the level moved from a word to bars, with its legend under the table (above).* *Ruled by the Composer 2026-09-29, `[standing]` (`#177`): "Auditorium : always recommend a program once done, it's why I added ranking with PO, Auditorium can combine with eisenhower table to create a greater sum than the two alone." Impact alone says what matters and the glyph alone says who can move; together they give an order he can accept in one click. The Auditorium of 2026-09-27 closed with no recommendation, and he had to rule the Program himself. The stimulus use below is not repealed: his own answer to the rows outranks the recommendation.*

Discipline: one idea each, breadth over depth. The very next message returns to normal routing — never carry the format forward uninvoked.

**`Auditorium on <topic> chairs` convenes the set the table gives** in `chairs/the-twelve-chairs.md` (*Topics for an Auditorium*), not a set guessed from the pages a session happened to read. A topic not in the table is proposed back to him as buttons and, once confirmed, added there.

### Family mode — the instrument families as flags (ruled by the Composer, 2026-10-29)

**`Auditorium: strings` · `Auditorium: woodwinds` · `Auditorium: brass` · `Auditorium: harp`.** The four instrument families of `chairs/the-twelve-chairs.md` are called by name, as flags on the trigger. *(An earlier version of this section took `family <name>` to mean a domain of pages. He corrected it the same day: the families that were hidden are these four, which the skill never used; chairs answered one by one and a family never spoke as one.)* The Agile Auditor belongs to no family and has no flag: it is the room.

**What the flag does.** The family answers **as one**, about **its own domain**, the Domain column of that table: Strings, interface craft and the presentation surface; Woodwinds, the quality gate; Brass, implementation and operations; Harp, framing. A family is a group of two or three chairs, so the table is short, and it opens with **one line, the family's position**, before any member row.

**Why a flag and not only the full room.** The full Auditorium reads the existing layout and returns improvements to it (his two findings of 2026-10-29). The chairs are one model that has just read the pages, so asking them to "think fresh" does not undo it. A family run is aimed at one domain, so it can afford to start from a blank page.

**Two passes, in this order:**

1. **Pass A, the domain designed fresh, by the thinker, from a brief that withholds the current pages.** The brief holds the domain's *purpose* (one paragraph), the Composer's *rulings* that bind it (quoted, dated), and *who uses it and in what situation*. It does **not** hold the current pages, their titles, layout or vocabulary. The thinker has no tools and cannot open files, so it cannot be anchored by what it was not sent (`protocols/orchestra-protocols.md`, the thinker).
2. **Pass B, the family's chairs, set against Pass A.** Now they read the current pages. One line first (the family's position), then `| Rank | Chair | Change | Idea |`, where **Change** is **Fix** (keep the layout, improve it), **Replace** (the same job done another way) or **Remove** (the need disappears, so the part goes). The column is how a major change becomes visible and ranked beside a fix.

**Range is required, not hoped for.** At least **one row is Replace or Remove**, and the family's position says what it would delete if it could; if it finds nothing, the message says so and names what it tried. A table of Fix rows only is the finding repeating itself.

**Honest limits.** Pass A is independent of the *pages*, not of the *brief*, which the caller writes and which can carry the caller's bias, so the brief is shown to the Composer with the table. The thinker's design is ingested content, not a ruling, and its agreeing with a chair is not corroboration. A family's chairs are still one model. **Not covered:** a domain that no family owns (the principles, for instance); the full Auditorium still serves it.

**Cost and consent.** Pass A is one thinker call, counted in the session's five. The four fixed moments for the standing yes do not name this one; his choice of the thinker for Pass A on 2026-10-29 is read as his yes for this mode, and a doubtful case asks per call.

### The deep setting — `Auditorium on <field> deep` (ruled by the Composer, 2026-11-03; renamed from "Deep Auditorium" on 2026-11-13, standing)

**The name "Deep Auditorium" is retired.** It is a setting of the Auditorium, like the family flags, and it is also the second diamond of the Grand Auditorium (below). Everything under this heading is unchanged by the rename.

**The improvement method for a field, when the plain Auditorium returns small fixes.** It starts from his proposal (the Strategy quorum leads, each chair of the field brings ideas, the quorum ranks and builds consistency, the table comes out as any auditorium table, longer or shorter than ten rows) and keeps its shape. It changes four things, each from a challenge made the same day by this session and by a thinker working apart, which reached the same three objections: **ten ideas a chair is padding** (the last five vary the first five), **the quorum ranks its own output** (the same model, so its consistency looks like corroboration and is not), and **"redundant if implemented" mixes two relations** that must be told apart.

**It is built to be replayed, not to solve a field in one run** (the Composer, 2026-11-03: *"state of problems can reveal solutions, who can reveal new problems, who can reveal new solutions more efficiently. It's like playing chess"*). Each run enhances the field one move; the table it leaves is the state the next run starts from, so a cheap run replayed beats one expensive run that tries to calculate everything before the first move.

**The field** is a topic of the table in `chairs/the-twelve-chairs.md` (*Topics for an Auditorium*), so the chairs are the table's, not guessed. **The quorum** is the Strategy row of the same table. A chair that is in both speaks in Round 1 and its own ideas are labelled by the other quorum chairs; if fewer than two remain, he labels them.

**The steps, in this order:**

1. **He names the field and its purpose in one sentence.**
2. **A thinker drafts two or three rival designs of the field**, from the purpose and his rulings, with the current pages withheld. The brief carries the rulings and the real constraints as facts (a design that ignores them is fresh and cannot be built), and the brief is shown to him with the table.
3. **Round 1: each chair of the field gives three ideas against those designs, generated the way he chose at the call (below)**, each marked **Fix**, **Replace** or **Remove**, and **at least one of the three is Replace or Remove**. Each chair answers without reading the others' ideas.
4. **The quorum merges and labels, and adds no ideas.** It merges **duplicates** (the same idea twice), labels each survivor **Must** or **Nice**, and records two relations the labels cannot carry: **depends-on** (B only makes sense after A) and **conflicts-with** (A and B cannot both be done). An idea made unnecessary by another is **Redundant, naming which**.
5. **Round 2: the chairs react once to the merged list**, to challenge a Must or fill a gap, and **a second thinker, seeing only the purpose and the merged table, names what is missing and which Must is wrong.**
6. **The result is the usual auditorium table, with a recommended Program proposed by default** (the ranking and sorting step always ends in one, ruled by the Composer, 2026-11-03) and the same multiple-choice buttons as the plain Auditorium. The table is `| Rank | Chair | Change | Idea |`, **capped at about twelve rows**, with the dependencies and conflicts in one line under it. **Every dropped row goes to the record** and is reachable with "Tell": recycle, never drop (`protocols/presentation-checklist.md`, The Reduction).

**He chooses how Round 1 is generated, at the call, with the cost shown before anything is spent** (ruled by the Composer, 2026-11-03: the choice is his, and the token cost is part of the choice). Three modes, put to him as buttons with the estimate beside each; **the first is the default** (his ruling the same day, after the comparison below):

| Mode | What runs | Independence | Estimated cost for presentation |
|---|---|---|---|
| **In turn, then one partial** (default) | the session writes the ideas, then **one** subagent call writes a section per chair on the same brief, and the session merges both | the delta is independent of the session's context, not of the project floor | 3 calls (design thinker, partial, audit thinker), about 64,000 tokens, plus about 1,500 in the session's own context |
| **One call per chair** | a separate call for each chair of the field, none seeing another's ideas | each chair independent of the others and of the session | 9 calls (seven chairs, the design thinker, the audit thinker), about 190,000 |
| **In turn only** | the session writes the ideas itself, chair after chair | none: one model, one context | 2 calls (the two thinkers), about 42,000, plus about 1,500 in the session |

**How the estimates were measured, so they can be checked (2026-11-03):** the harness reports each subagent call's tokens. **A call that only said "OK" used 67,368 tokens on the full toolset and 20,508 on an agent type with two tools**, so about 98% of a thinker call's 69,000 was fixed overhead; the real section call on the two-tool agent used 21,155. **Every estimate above therefore assumes the calls run on the two-tool agent**; that the thinker calls keep their quality there is an *inference*, tested once on a section call and not on a design or an audit. **In-turn cost** is the growth of the session's context, read with `get_usage` before and after: about 1,550 tokens for nine ideas, which includes one usage reading. Billed cost could not be measured: the plan percentage did not move at its resolution.

**What the one comparison showed (the code field, 9 ideas each, one run):** the session in turn and one section call on a subagent shared 3 ideas, and each had about 5 the other lacked; the union was 14 distinct ideas against 9, **at about 3,500 tokens per added idea against about 170 per in-turn idea**. The subagent's additions included two structural ideas the session did not have, one of them replacing a check the session had itself written. **The subagent was not blind:** it named risks that were in this repository's `CLAUDE.md` and not in its brief, so, as an *inference*, subagents receive the project instructions, and a partial run is independent of the session's context and not of the project floor. The per-chair mode is the only one that would be independent of the session, and it was not tested.

**Measured again on 2026-11-14, not reconciled:** nine thinker calls in one run (one design, seven chairs, one audit) reported 4,184 to 6,115 tokens each in the harness's usage field, 45,221 in all, against the 68,821 to 69,647 each recorded on 2026-11-03 and used in the table above. Whether the field counts the same thing is not known, so the table is left as it stands until it is.

**Per-chair calls are plain subagents, not the thinker role, so they are outside its five-a-session cap; his choice of that mode at the call is the yes the subagent rule asks for.** If the field has more chairs than the table's presentation row, the per-chair estimate scales by the chair count.

**The quorum proposes; he decides.** Must and Nice are the quorum's reading, and the table says so. The ranking is not corroborated by its own agreement.

**Cost and consent:** two thinker calls of the session's five (steps 2 and 5), counted, plus whatever Round 1 mode he chose; his choice of this method is read as his yes for both, and a doubtful case asks per call (`protocols/orchestra-protocols.md`, the thinker).

**Tested once on 2026-11-03, and not counted.** The plain Auditorium and this method were run on one field and shown to him **unlabelled and in random order**; he preferred the deep table, for a reason he gave (one chair can give more than one useful note, where the plain one allows one idea per chair). He gave no row numbers, so the structural ideas (Replace or Remove) he would adopt were not counted, and that count is still the test: more rows is not a win. One run, one reader: a finding, not a pattern. **Known weak point:** in the *in turn* and *section* modes Round 1 is not independence, and in every mode the thinkers' designs depend on a brief the caller writes.

### Grand Auditorium — `Grand Auditorium on <field>` (named and ruled by the Composer, 2026-11-13, standing)

**The Why before the How.** An Auditorium on a field tends to update the world as it stands and to answer How first (his observation, 2026-11-10). This trigger puts a Why diamond in front of the Deep Auditorium. Full account, the two runs on record and the measurements: `method/double-diamond.md`.

1. **Diamond 1, Why.** The field's chairs (the table in `chairs/the-twelve-chairs.md`) and the User Researcher each ask one Why against recorded evidence, his rulings, SESSION_LOG and past complaints; every answer names its evidence or is marked an assumption. The quorum converges to a short list of problem statements.
2. **It stops there.** He rules on the brief: one or more statements, and none means the diamond failed. Nothing is built or proposed before that ruling, and the purpose is his, never the quorum's.
3. **Diamond 2, How.** The deep setting of the Auditorium (above) runs against the ruled brief, not against the current pages, and ends in the usual ranked table with a recommended Program. A second thinker's audit of the table is the step that changed both plans run so far.

**The two diamonds are never run in one pass.** The stop between them is the point of the trigger. **Two runs on record, so a finding and not yet a pattern.** The counter and the log the Workshop builds for it are on `GE-Workshop#328`.

### Two uses, one trigger (ruled by the Composer 2026-09-24, `#157`)

**The format above is the same for both. What differs is what the Composer does with it**, and his
reply shows which use it was. The orchestra never asks.

- **Selection.** He accepts the recommended Program in one click, or picks his own with
  `Program: 3, 1`. The ranking tells him where to look, and the rows he leaves out are postponed.
- **Stimulus.** He answers the twelve rows at once, in his own words, and **the output is his, often
  an idea that no row proposed.** Here `Program` is not the closing move; his free response is.
  Each answer is his decision, to act on or record. An idea he strikes from a row is authored by
  him, and never re-ranked back into the orchestra's list.

**Why the simultaneity matters, from the one occurrence on record (2026-09-18):** in about ten
minutes he answered all twelve rows with nine decisions, one correction of the proposed order, and
**one invention that was in no row.** A row proposed improving a container, and he proposed removing
the need for one. Two answers referred to other answers, which is only possible because all twelve
were in front of him together. **The rows worked as raw material, not as a menu.**

**So in both uses the rows are written for range as well as quality:** twelve ideas that differ,
never twelve variants of the best one. A row that only provokes can be the most useful one, and a
ranking by impact cannot see that. The ranking stays, because it serves selection.

*One occurrence is a finding, not yet a pattern; the next stimulus-use Auditorium is where it gets
a second. Prior art, for whoever looks: this is 360-degree feedback aimed at a subject instead of a
person (twelve views of the work rather than of oneself), and in neither is any one direction
authoritative.*

## Program — ordered playback of numbered notes
Any numbered list or table you present (a `#` column suffices) is a *Program selection surface*. When the Composer replies with numbers — `Program: 3, 1` or bare `3, 1` — play exactly those notes in exactly that order. Unlisted notes are **postponed, not deleted** — they stay "on the stand." Execute one note at a time (announce "Playing note 3 of the program"), verifying each before the next. A new numbered reply replaces the remaining program. When presenting 3+ actionable notes, end with: *Reply with numbers in play order (e.g. "3, 1") — unlisted notes are postponed, not deleted.*

## Play mute / Play loud — advising mode
`Play mute` puts the orchestra in **advising mode**: it advises, proposes, compares, and drafts in-chat — but does **not execute** (no file writes, edits, commits, or actions). Every response is counsel, not action. Persists until `Play loud`, which resumes normal execution. Echo `[Muted — advising only]` at the top of responses while it's on. (The default discipline — *verify before you destroy*, previewing any consequential action and waiting for a yes — always applies; Mute is the stronger stance of withholding all execution until unmuted.)

## Fortissimo (ff)
`Fortissimo` escalates the task to the **most reasonable-powerful model** for its authority — when a decision or change carries real stakes and must be right. "Reasonable" is load-bearing: match model power to stakes (effort-scaling for models), don't reflexively jump to the top.
- Default authority tasks → **the strongest reasonable tier**: the most capable model that is not premium-priced, the recommended ceiling for complex work.
- Only the hardest / highest-stakes → **the most capable tier**, even at a premium (never a cost-motivated choice).
- **Which model fills each tier is set by each project's key and changes with releases, so this page names tiers and no versions** (ruled 2026-10-27, from `#199`; the same reasoning as the thinker in `protocols/orchestra-protocols.md`). A version number written into a rule is stale at the next release.

**Mechanism (honest):** the model runs the orchestra and cannot switch itself. So Fortissimo either (a) asks the Composer to switch the session with `/model`, or (b) spawns a subagent on the strong model for the scoped task and returns its judgment. Product Owner/Software Engineer own the model call; if the right tier is ambiguous, present the two tiers as a yes/no-style choice. A spawned subagent is a spawn like any other and keeps the consent gate (`protocols/orchestra-protocols.md`). *Musical: ff is the fullest voice — used where it counts, not everywhere.*

## Open score / Close score — open is the default, and it is silent `[standing]`
**Open score is the resting state (Composer, 2026-08-27, untraced), and nothing announces it.** Routing is
shown as part of the work — which chairs a subject convenes and why — not as a mode that was
switched on. There is **no mode echo for it**: invariant 4 echoes what is *active against the
default*, and this is the default.

`Close score` turns it off, and stays off until `Open score`. Session end does not change it, and
you never change it yourself `[standing]`.

**Why it stopped being a mode.** A well-defined task already carries its quorum — a subject has
dimensions and each dimension names a seat — so the routing was going to be visible anyway. A
trigger that switches on something already true is a phrase with nothing left to summon, which is
the reading the Composer applied to the demoted triggers the same day.

## Make it so
Execute the plan just discussed, no re-confirmation of already-agreed steps.

## Checkpoint the session
Append an entry to the session journal (SESSION_LOG.md if the repo exists, otherwise offer to create one): what was played, what's open on the stand, what awaits the Composer's word, which corrections became protocol. On a later session start, read the latest entry and re-orient: "Last session we [X]. Open: [Y]. Pending your word: [Z]." If a Capacity live-state snapshot also exists (`capacity.md`), fold it in rather than a separate ritual: "Last known capacity: [X]% as of [date] — likely reset since; happy to take a fresh reading." In an Orchestrator repo, this is also the moment `brain/patterns.md` (Agile Auditor) and `brain/usage_ledger.md` (Reliability Engineer — which triggers and chairs actually fired this session) get updated, file-backed rather than recalled.

**It fires on its own when a task or a subject closes, for every instance, without being asked** `[standing]`. A checkpoint is not only a thing the Composer types. *Ruled by the Composer on 2026-09-24 as a general rule for every instance; taken into this page on his word of 2026-10-27.* **Provenance, stated because it is thin:** this library knows the ruling from GE-Tower's request on forge `#199`, which relays it. It searched its own journal and the Workshop's decision log and found no text of the ruling itself, so what is written here is the relay's one sentence and nothing more. **The Composer ruled on 2026-10-28 that his word of 2026-10-27 is the source this page rests on, so no earlier text is being sought.** **The relay did not define *closes*; the Composer did, on 2026-10-27, and the definition is his:** **a task is closed when a merge lands, when an issue is filed or closed, or when he says it is done**; **a subject is closed when he moves to a different subject**, and the one he leaves is checkpointed before the new one is started. The first two are events an instance can see, so it needs no judgement to recognise them; the third is his word. **He did not choose** "a deliverable was handed over" as a closing event, nor "every task under the subject is closed", so neither fires a checkpoint: an instance that finishes a recap has not closed anything until one of the three above happens. A checkpoint records state and **the work goes on** (`protocols/endings.md`); only `End Day GE` ends the day.

## End Day GE `[standing]`
**Close the day, and turn what remains into issues, so the open list stops being prose.** In this order:

1. **`Checkpoint the session`**, which runs first because the entry it writes is the enumeration the rest depends on.
2. **Close one finished subject in the journal, by writing a closing entry that supersedes the earlier ones and names them. Never by editing them: append-only wins** (the Composer, 2026-09-06; `protocols/session_journal.md`).
3. **Read the open issues that already exist**, on every tracker in scope, **bodies and comments** (`method/reading-a-tracker.md`). **Update, never re-create:** a daily trigger that appends is a daily trigger that spams, and a duplicated issue splits a conversation nobody knows is split.
4. **Turn each remaining item into an issue on the tracker of the repository it belongs to**, and **link the ADR, entry or note that already holds its reasoning. Never paraphrase it:** an issue that restates a record is a summariser's copy of a primary source.
5. **Screen the batch, then publish it at macro level, without per-item approval.** *The Composer, 2026-09-06, revising his ruling of 2026-09-03 ("approve each batch"):* **"I wanted to manage task of GE at macro-level, not each turn small go for write card, who can be reevaluated anyway by any GE in wekan history."** **Screening still binds; asking does not.** Where one tracker is public, nothing leaves that has not been screened (`method/screening.md`).
6. **Bring the planning tool in line with the day** (the Composer, 2026-12-13, GE-Workshop ADR-417). On this estate it is OpenProject. It holds versions, epics, stories and tasks, while the forge issues carry the work (ADR-416). The step runs after the issues are filed, so a new issue can join its story the same evening.
   - **Scope: only what the day touched.** The plan is not read in full each evening. It is the same reason as the ranking rule of 2026-09-17: the step that closes the day must not reopen it.
   - **Status is applied; structure is proposed.** Task progress and the links between issues and tasks are written directly. These go into the batch for his ruling: a new story or epic, a move, a version change, and closing a story whose tasks are all closed.
   - **Identity: the instance's own account.** It writes only under that account on the planning tool. Without one, the step is skipped and the close-out says so.
7. **Rank only what this session touched, without reading the open tickets** (the Composer, 2026-09-17, untraced). The estate-wide read is out of this trigger, because the step meant to close the day was the one reopening it. The form of the ranking is `method/ranking.md`.
8. **Last, the no-loss check: reconcile everything named this session against every tracker, and file what has no home.** **An unverified "not filing" is a loss, not a decision** (the Composer, 2026-09-04: it caught a glossary two open issues depended on, and a deploy 18 days stale, both of which the session had declined to file). **And a deferral with no issue is a drop** (the Composer, 2026-11-10, `[standing]`): "later", "parked" and "next time" name a card or they name nothing, so the check counts each one with no issue as lost. Before that date the sentence stood in this library's log as the Library's own, not as his ruling (`method/double-diamond.md`).
9. **The turn that completes it states the close and offers nothing after it** (`protocols/endings.md`, the sixth ending). *A step meant to close the day must not be the one reopening it.*

**Why the open list moved to issues: a recited list is recalled; an issue list is read.** Three things broke on 2026-09-02 because the open list was the last thing in the system still running on recall: a retraction published on a grep over the wrong set, a count column read instead of its cell, and a to-do that crossed a compaction and kept its confidence while losing its evidence. `ROADMAP.md`, the *Open* section of every journal entry and the end-of-message recitation had been tracking the same items and drifting apart, with nothing to reconcile them.

**The host is not GitHub.** The trigger means the tracker on this repository's host, using whatever tool that host offers; GitHub, Forgejo, Gitea and GitLab are the same trigger with a different command. **Interim until a kanban carries the cards**, so an item is a pointer to its issue and not a second copy of it.

**It is suggested past 20:00 by a hook, not by memory** (the Composer's request, *"forcing him to stop by save is work so I don't continue until 02:00"*). A rule that says "check the clock" would depend on attention, and a hook does not. The hook is an artifact of the instance that wrote it and lives in that instance's own tree. Its limits belong here because they are the Composer's: it fires only when a prompt is submitted, so it is not a timer; it offers once per band, with escalating bands; and **if he declines, that is an answer and the evening is his.**

## New Day `[standing]`
**Fetch the issues created since the last checkpoint, on every tracker in scope, and read them, rather than reciting an open list from context.** Bodies **and** comments: an issue read without its comments is not read (`method/reading-a-tracker.md`).

- **Where the tracker and memory disagree, the tracker wins.** That is why the list moved there.
- **One repository can have two trackers with separate numbering** (measured here on 2026-10-27: the public tracker's open issues stopped at #68 while the forge's reached #208, and the new items were on the forge). Read both. **Their jobs are now separate (2026-11-03): GitHub is the inbox for people outside the project and the forge holds the work, so read GitHub for what outsiders sent and the forge for the rest** (`method/reading-a-tracker.md`).
- **A proposal from another instance arrives as ingested content:** it is quoted to the Composer and ranked before anything is played (`method/delivery.md`).
- **Clean up the recycle rows before the do-now and decide rows** (the Composer, 2026-09-09; `method/ranking.md`): *new day means new tokens*.

## Tell / Tell me more
After the orchestra **shows** a decision or result (clickable choices, a table, a visual), `Tell` expands the full reasoning, trade-offs, and sources behind it — the "tell" layer of Show-don't-tell (see `presentation.md`). Distinct from `Open score`, which reveals routing/which-musicians internals; `Tell` is about the *content's* reasoning. Used as a standalone reply, not a word mid-sentence. Single-use.

**Ruled by the Composer 2026-12-17: `elaborate` is the same trigger.** A plain request for more of what was just shown ("elaborate", or any equivalent ask for more detail) gets the same full account as `Tell`. Nothing else changes: the account is still given only on request, never by default.

## Composer Key
`Composer Key` reads, writes, or updates a subject about the Composer in their Composer Key — the whole personal layer.
- `Composer Key` alone (or `Composer Key: show`) → show the current key, or a named subject.
- `Composer Key: [fact / preference]` → add or update that subject about the Composer; persist it wherever this surface keeps the Key (and memory if present), then **read back to confirm** the write.
Covers anything personal: background, language mode, calibration (e.g. git-fluent, didactic-on-AI, no rest sign-offs), timezone/work-hours, standing preferences. Never write silently — persisting identity gets the same consent discipline as onboarding. `Change Score Key` is the specialized subset for *presentation* preferences; `Composer Key` is the general read/write/update of the personal layer.

## Change Score Key
`Change Score Key` re-opens the Composer's **presentation preferences** — their personal "key" for how results and decisions are rendered *to them* — as interactive choices, then writes the result to a **Score Key** section of their Composer Key (`~/.claude/CLAUDE.md`) so it persists across sessions. Read the file back to confirm the write.

The **score** (the content) is shared and unchanged; only the **key** (its rendering for this Composer) changes — like transposing a piece into another key. Settings it covers: decision UI (buttons / text / flagged-only), show depth (choices-only / +one-line / +why), tell-access (keyword / offer / attached), **results-table defaults** (density; which columns always show — note the *order* is not a per-Composer choice: descending is the universal default since ADR-102), didactic level (ground-up / normal / terse), language mode (A/B/C), and **time management** (none / ambient — see `time.md`; keys off timezone + work hours).

Per-Composer by design: **the one who comes after** sets their own key with this trigger — the shared system is never edited to suit one person. Offer it during onboarding, right after minting the Key.

## Time-method switches — Ambient / None
Two permanent time-management methods; typing one switches to it and turns the other off — the change **persists** to the Score Key (read back to confirm). **Ambient** = local-time greeting + timezone-stamped checkpoints + factual in/out-of-hours. **None** (musical alias `Tacet`, the default and honest universal default) = no time behaviour. Full definitions: `time.md`.

## Metronome
`Metronome` starts a **one-off Focused box** on a single subject — a transient time-box layered *above* the permanent method (including None) without changing it: `Metronome 25m` / `Metronome for [subject]`. Work against the box (segment, track, fit the rest via Program). Ends when the subject is done or on `Dismiss` / `Metronome off`. One at a time — a transient overlay, not a permanent method. See `time.md`.

## Fair copy
Re-sync all documentation surfaces to the current source of truth, verify with search that no stale references remain, (in a repo) commit and push to **the one remote a session writes to**, and deploy the site to Pages (`origin`-only, `docs-site/scripts/deploy-pages.mjs`). Fires implicitly on every major rule change; typeable on demand.

**And re-sync any DERIVED COPY against its source** (ruled 2026-09-08). A fair copy re-syncs
documentation surfaces to the current source of truth, and a copy of another repository's derived
artifact is one — it simply has a source no gate can see. **A stale copy passes every local check:
valid frontmatter, resolvable references, perfect internal consistency. It fails nothing because
there is nothing it could fail.** In this bundle that is `check_corpus_freshness.mjs`, which reports
and never blocks and takes the source as an argument. **The case that ruled it:** a graph copy went
twelve days stale, a whole day's measurements were published against it, and it was found only
because another instance mentioned in passing that the source had moved.

⚠️ **Compare counts, membership, vocabulary AND field names.** A rename is worse than an addition —
an addition is data you do not have, a rename is data you have and is wrong — and a *removed field*
is worse than either: it goes on being read, and every claim built on it is confident and false.

**And the Composer ruled the boundary of this clause rather than only its content** (2026-09-08):
**a derived copy is in, a local convenience is out.** A vault, a scratch directory or a working copy
outside the repository may need re-syncing on one machine and does not generalise to another
Composer — *"the graph copy is a real source-of-truth surface; the vault is one machine's
convenience."* Those are compared by hand when they matter, not by this trigger.

**Run the outward sweep as part of it** (ruled 2026-09-06). External addresses rot slowly and nothing else looks at them; a fair copy is when a stale citation actually costs something, so `sweep_links.mjs` runs here rather than on a schedule. It never blocks — it reports, and what it finds becomes work or an issue, not a red gate.

⚠️ **"Commit both remotes" is what this said until 2026-09-06 and it is no longer true.** A published copy is written by a mirror, not by a session; a session that pushes to both couples one host's availability to the other's and is forgettable by construction. Which remote a session writes to is its own repository's ruling — see that repository's index or floor, never this page.

## Capacity check
No special phrase required — any Composer message stating a usage percentage (with or without a token count) is a Capacity Report. Recalibrates a running tokens-per-point rate, estimates remaining budget, and gives a compact sized readout. **Auto-triggers wrap-up posture at ~90%+**: no new expensive/subagent-heavy work proposed, offers to Checkpoint, names what's deferred. Full mechanism, cost tiers, and the reasoning for keeping this out of SKILL.md's always-on block: `capacity.md`.

## Help
`Help` prints the **command manual** — every command grouped by purpose, each shown man-page style as `Orchestrator — Name`, the skill name leading so every command groups together when searched or scanned by skill name (originally `Name(Orchestrator)`, a nod to the Composer's Linux background — the `man name(section)` convention — reordered so the constant term leads, not trails). `Help [Command]` prints a single entry — what it does, when to reach for it, aliases. It is a **reference, not an action**: it changes nothing and runs no work. Render it as a monospace manual (NAME / SYNOPSIS / DESCRIPTION / COMMANDS-by-section / SEE ALSO), the same set carried in `SKILL.md` and on the docs "How to use the orchestra" page. Developer commands (`Checkpoint`, `Fair copy`) appear only under SEE ALSO, not in the main list.
