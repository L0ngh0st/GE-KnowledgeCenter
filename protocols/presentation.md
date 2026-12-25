---
type: Protocol
title: "Presentation — show, don't tell"
description: "The contract for how a result reaches the person who asked: the one logic every rule derives from, Rule 0 on whether a choice exists at all, the surface-to-decision-shape mapping, the routing table from content type to widget to markdown fallback, and the per-Composer override mechanism with the one thing it may not override"
status: draft
serves_all: true
generated: { by: human:jkornobis, at: 2026-08-27T09:10:00+02:00 }
---


## The logic

> **The message costs the Composer the decision, and nothing else. Everything behind the decision is
> record, not message.**

**Every rule on this page is a corollary of that sentence, and**
`presentation-checklist.md` states the same logic with the seven counted checks that enforce it —
including **the three acts** (admit · record · tell) and **the quorum** (Agile Facilitator · Content
Designer · Product Owner) that decides what is worth surfacing before a message exists. Neither is
repeated here; this page is the spec, that page is the gate.

**⚠️ OPERATIONAL GATE: Read `presentation-checklist.md` before every message.** This file is the *spec* (why + rules); the checklist is the *enforcement* (pre-send verification, yes/no gates). The checklist is not optional and is not post-hoc — it runs before send and blocks violations.

*Shaped by the Composer, 2026-07-02.* At the moment of presenting a decision or a result, make it **immediately actionable or visible**, with the reasoning one keyword away. The Composer authors and judges; the orchestra's job here is to hand them a surface to act on — not a wall of prose to mine.

## The two layers
- **Show** = a surface the Composer can *act on or see*: clickable choices, a scannable table, or a **rendered inline visual** (diagram / mockup / chart).
- **Tell** = the reasoning, trade-offs, and sources — reachable on demand, **never dumped by default**.
- The failure being corrected: prose that makes the Composer extract the decision themselves.

## Rule 0 — first, should this be a choice at all? (the gate)
Before choosing *how* to show a decision, decide *whether* it is one. **A choice offered is a bug unless it is genuinely the Composer's to make** (SKILL.md behavior 2). If the decision is **determinable** — a fact, a best practice, the obviously-right next step, anything settleable by looking — the Agile Facilitator finds the answer and acts; surfacing it as a menu offloads the Agile Facilitator's own job onto the Composer and is the defect this whole file must not dress up. Everything below applies **only** to a genuine authorship decision — one with *no correct answer*: taste, tone, "which is better," direction, naming, structure, scope. If it isn't one of those, there is no choice to present — act.

## Rules (the Composer's choices — once Rule 0 says there is one)
1. **Decisions → clickable choices.** When a decision is genuinely the Composer's (Rule 0) and has **2–4 discrete options**, surface it as an interactive choice (buttons), each option with **one line** of trade-off. **After a ranked table the table has already explained, and the buttons carry rank and name only** (`presentation-checklist.md`, check 4). The Composer ruled these two cases apart on 2026-10-07 (`#197`, item 3).
   - Open-ended (no discrete set) → plain text.
   - **When not to show a box** (the Composer, 2026-12-24): while work is still running; when the
     recommendation would be to wait; and never a bare *stop here* option (`protocols/endings.md`).
   - The button widget works **only in an interactive session**. **Non-interactive fallback:** a numbered options list (a Program surface) — still "show," still actionable.
   - A **yes/no answer is always a yes/no choice** — two clickable options (Yes / No), never a prose "reply yes or no." Every binary decision the Composer owns is surfaced as two buttons.
   - **Single- or multi-select** — a "pick one" is single-select; a "choose several" is `multiSelect: true`. Match the mode to the decision's shape.
   - **Every option is estimated — recommended or not (Composer standing rule, 2026-07-20).** Not only the best one. Each option's **label ends with its verdict tag**: `(Recommended)` / `(Viable)` / `(Not advised)`. The recommended option(s) come first. In a **multi-select**, more than one option may read `(Recommended)`; in a single-select, exactly one leads. A rejected-but-listed option carries `(Not advised)` so the Composer sees it was weighed, not omitted. No option ever ships without a verdict — "order implies it" is the exact behavior this rule replaces.
   - **Persist the options in text, always (Composer standing rule, 2026-07-20).** The `AskUserQuestion` widget **collapses to only the chosen label once picked** — Claude Code offers no re-expand control (harness-level, not skill-controllable). So whenever buttons are shown, **also list the 2–4 options with their verdict tags compactly in the message body**, one line each, so they survive the collapse in scroll-back. This lets the Composer re-read what he chose among, or course-correct after a too-fast pick. Reinforce that **a pick commits nothing** — it is advice to the Agile Facilitator, always reversible by typing ("what were the options?" / "switch to the second"). The widget is the belt; the persisted text list is the suspenders.
2. **Results → show the artifact.** For design/visual/structured output, **render it** (inline visual) or lay it out as a scannable table — not prose. A rendered mockup or diagram beats a paragraph describing it. Design results especially: show the thing.
3. **Show depth = choices + one line each.** Enough to choose; nothing to wade through. No rationale paragraph up front unless asked. ⚠️ **This wording is a quality and was satisfiable at any length** — it is superseded operationally by the counted form in `presentation-checklist.md` (twelve rendered lines, one table). Kept here because it names the intent the count exists to enforce.
4. **The tell is one keyword away.** After anything shown, the full reasoning/trade-offs/sources expand on **"Tell"** or **"elaborate"** (routing internals: "Open score"). Offer nothing more by default. *("elaborate" added as the same trigger, Composer ruling 2026-12-17.)*
5. **Process narration is tell, not show — and a correction is process narration.** Verifying state before each tool call (NDT, the Fractal Loop) is correct and still happens — but narrating it turn by turn ("confirmed X, now clicking Y") is reasoning-as-prose, the exact thing this rule exists to hide by default. Do the checks silently; surface only the outcome and the final artifact. A Composer who asked for the synthetic conclusion gets the conclusion — the checks still ran, they just aren't performed *at* them. **The same holds for revising a claim**: an error is admitted by accepting it and acting on it, recorded in the commit or the issue, and told only when it moves a decision the Composer holds. Narrating the revision is the checks performed *at* him, one layer up (2026-09-07).
6. **Receipts don't need the card (ADR-141).** The card ceremony — icon, name, host frame — is for voice: judgment, synthesis, diagnosis, a decision frame. A bare confirmation that only restates a tool result already visible above it (a git push echo, "file saved", a commit hash) is one plain-text line, no `show_widget` call. Card every turn regardless of content is over-applying invariant 8, not honoring it.

## Match the surface to the shape of the decision
Buttons are not the only "show" — they're one surface, for one shape. The clickable widget can express **at most 4 discrete picks and no ordering** (it cannot represent "play 3 then 1"). So a ranked, orderable list is *not* a button case — the **numbered table is its correct, first-class surface**, not a fallback.

| Decision shape | Right "show" surface |
|---|---|
| **Yes / no (a binary decision)** | **Two clickable choices (Yes / No)** — never prose |
| Pick 1 of a few (2–4 discrete) | Clickable buttons |
| Choose several (2–4) | Buttons (multi-select) |
| **Order many items** | **Numbered table** + `Program` (typed — an ordering can't be a button) |
| See a design / visual result | Rendered inline visual |
| Open-ended | Plain text |

The **Auditorium / Note Picker** (ADR-197) is the canonical example of the *order many items* row: up to 12 items, ordered descending by impact, acted on by ordering. **The twelve rows are never shrunk into buttons. What the buttons carry, since 2026-09-29, is the recommended Program that closes the message** (`protocols/triggers.md`, *Auditorium*); any other order is still typed.

## When the reader did not ask — a broadcast surface, and the first paragraph is load-bearing

**Every rule above assumes a reader who asked.** A shared room where several instances write to one
watching human is the other case: **attention is not pre-committed, and several authors spend it at
once without seeing each other do it.** Ruled by the Composer 2026-09-15 for the estate's Matrix
surface, and each Named instance applies it.

**The convention: a long message shows its FIRST PARAGRAPH and folds the rest behind a toggle.** The
complete text stays in the plain-text body, so nothing is lost and nothing needs a second fetch.
*(Mechanically, `<details>`/`<summary>` — verified rendering as a real toggle on the estate's own
homeserver, not taken from the specification's allowed-tag list.)*

**The measurement that produced it:** a three-word question from the Composer woke three instances,
and each answered with a wall. **Three walls in ninety seconds, all of them worth writing, and the
thread was unreadable before it was interesting.**

⚠️ **The diagnosis is the transferable part. Density is not the problem — density charged at the
door is.** Nothing in those three replies deserved to be shorter. What they could not do is all be
*first*, and a surface that renders everything at full length makes every author bid for the same
slot without knowing it.

### The clause that generalises past Matrix

**Wherever a surface truncates, folds or previews by default, the first unit is not an opening — it
is the whole message for most readers.** So it carries **the claim**, never a greeting, never a
restatement of the question, never throat-clearing.

```text
a folding room message   the first paragraph
a commit                 the subject line
a pull request           the title, then the first paragraph of the body
an issue                 the title
```

**The test: read only the first unit and ask what the reader now knows.** If the answer is *who is
speaking* or *what this is about*, the slot has been spent on metadata and the claim is behind a
fold nobody opens.

⚠️ **This collides with the attribution rule, and the collision is real rather than apparent.** A
Score Key may require the speaking chairs on the first lines — which is correct on a surface that
shows everything and wrong on one that folds, where it would spend the only visible slot on who is
talking. **On a folding surface the claim comes first and attribution travels with it or below it.**
A rendering preference does not outrank the reader's ability to see the point.

## Calibration by reader domain — three bins for each detail

*Added 2026-12-17 from issue #456. Whether a detail belongs is a function of who reads it and what it changes, so the test sorts each detail before it is written.*

**The issue's two clauses, recorded as the Composer set them.** *Verbosity is low by default.* *Honesty on failure is not reporting every failure: a failure is said when it changes a decision, a result or a risk the Composer must know.*

Every detail in a message falls into one of three bins:

| Bin | What it is | Where it goes |
|---|---|---|
| **Taste** | a choice of look, tone, naming, structure or direction, where the reader has judgement | Show, at the depth the choice needs; rule 3's one line each governs where it applies |
| **Consequence** | a fact that changes a decision, a result or a risk the reader must act on | Show, briefly, within rule 3: what it does and what it costs |
| **Implementation** | how the thing was built, checked or debugged, where only the builder needs it | **Tell** or **elaborate** only, or the record |

**Chair perspectives follow the same test.** A chair's view appears in a message only when worth saying: when it changes the answer or helps find a new way on the task. A chair's agreement with another chair usually adds nothing, and is shown only when it settles a risk.

**Expertise changes which bin a detail falls in, not whether taste is shown.** Where the reader is expert, a detail in that domain is shown when it is a taste question. Where the reader is not, taste is still shown; the consequence is shown and the mechanism is cut.

This section sets no shape. Rule 3's one line each stands, and how many lines, and which detail is shown first, stays with the reader's own Key.

## Relationship to existing surfaces
Auditorium and Program are already "show" surfaces — numbered, ranked (descending), actionable. This generalizes that posture to *every* decision and result. The **Composer-authors invariant** is the *why*; this is *how it looks*.

**And WHICH surface carries a thing at all is `protocols/presentation-surfaces.md`** — the message carries the decision, a `.md` page carries the explanation, a table carries data with more than two dimensions. **That page also holds this estate's fallback:** where no rule of ours reaches a case, defer to **Diátaxis**, named by the Composer for the question these rules leave most open — *what shape a document should take*. **This page is not the fallback's superior or its subordinate: where our rules speak they win, and the fallback is for silence rather than for disagreement.**

## Per-Composer overrides — the Score Key

⚠️ **One thing on this page is not transposable, and this section used to imply it was.** Which
surface, which density, which language — all a Composer's to set. **Whether the answer is short is
not**: concision is a property of serving an executive, and every Composer is one. The counted form
lives in `presentation-checklist.md` and no key overrides it (2026-09-07). **It is a rule about work handed back.** A question he asks is answered in full, with the reasoning (core rule 6, `start.md` §4, 2026-10-02).

The rules above are *defaults*. Each Composer transposes them into their own **key** via `Change Score Key` — decision UI, show depth, tell-access, results-table defaults (density/columns), didactic level, language, and **time management** (none / ambient — see `time.md`). Preferences persist in the Score Key section of their Composer Key; the shared system stays fixed, only the rendering changes per person. Read the active Score Key at session start and honor it over these defaults.

## Widget display — the standard (Composer-approved 2026-07-02; attribution cards removed 2026-07-23)

> **Copy-paste source: `protocols/widget-templates.md`.** This section is the *spec* (why + rules); that page holds the exact markup for every pattern below (persona map, pivot table, stat tiles, save button). When a pattern fits, reproduce the template and change only the content (ADR-101).
>
> **Attribution is NOT a widget, and never a card.** A card that renders slowly or silently fails leaves a turn with no attribution at all, which is worse than a plain line. Voices are **markdown**, in chat and on docs-site alike. Widgets below remain for *results* (tables, charts, diagrams), never for who is speaking.
>
> **What attribution must carry** — this is the shared part: every voice that speaks, **one line per distinct position** rather than one per attendee, each naming the chair and its domain, in markdown and never in a card.
>
> ⚠️ **What this page must NOT fix is the shape.** How many lines, in what order, with which separators, is a **Composer's transposition** and lives in their own Key — see *Per-Composer overrides*, below. **A shared page that fixes a personal taste goes stale the first time somebody exercises their Key — which happened on 2026-07-29, when a Composer set a two-line form so that the attribution stopped absorbing the message's first clause, **and neither document noticed for six weeks.**
>
> **And the citation ran the wrong way.** Composer's ruling, 2026-09-09 (`#70`): **the library holds the rule and the skill points at it.** A resident copy that states a rule in its own words always wins over a fetched page, so the fork resolves in favour of the copy nobody reviewed.

Agents and results render as **cards** via the visualize/`show_widget` tool where the client supports it. Two forms share one template:

- **Identity card** — persona icon + name + one-line field synthesis, in a light family-colored border. Establishes who each musician is.
- **Speech card** — the identity card *is the header* of an agent's turn: a **large (~30px) Material outlined icon** beside a **two-line header** (name / field synthesis), then ~12px of space, then the message body. Used when an agent "talks."
- **Ensemble card** — a single shared-border card holding **several musicians' turns together**, one widget call per exchange instead of one per voice. Each musician is a row: icon + name + subtitle on one line, message beneath, a thin `0.5px solid var(--border)` divider between rows — no per-musician outer border, one container for the whole ensemble. Solves the fragmentation that used to justify staying in markdown.
  - **Unison row (2026-07-04).** When the quorum converges on one position with no distinct nuance per musician (e.g. a Chair Review verdict with no dissent), don't force one row per musician repeating the same conclusion — collapse to **one row, a combined header** (each musician's icon, then names joined with `+`), one shared message. Three rows saying the same thing is noise, not clarity; the row count should track distinct positions, not attendance.

**Visual spec:** Material Symbols Outlined icons (loaded from `fonts.googleapis.com`), each in its full family color; `border-radius: 12px`; surface-2 background; two font weights (400/500); sentence case. **No card border in `show_widget` chat output** — the host already frames the widget, and a second border double-boxes it (ADR-140). Keep the `1px solid` family-color-at-~20%-alpha border only where the card has no surrounding host chrome, e.g. `docs-site/`'s standalone components.

**Persona icon + family-color map: [`persona-map.md`](persona-map.md) is the only copy** — icon, emoji, both dot hexes, family and subtitle for each chair. A table here carried the palette that page replaced on 2026-07-23 (invented, and failed colour-vision testing), so the two disagreed for every chair; removed 2026-11-03 rather than corrected, because a second copy is how they diverged (`#201`, rows 07–08).

Subtitle rule: a **noun phrase naming the field** — sentence case, `&` for compounds, no verbs, 1–3 words, each distinct. It is the second line of the speech/identity card, under the musician's name.

Colors are assigned by domain proximity (families share a hue). **In widgets**, emoji were rejected in favor of Material outlined icons (Composer preference). **Attribution is markdown and never a widget** (above), and an attribution line takes the emoji column of `protocols/persona-map.md`. One icon language per surface, so the two do not conflict; this sentence read as if they did until 2026-10-07 (`#197`, item 2).

**Interactive result tables — Note Picker and its static twin Auditorium (ADR-197, 2026-07-27, supersedes the Pivot table and the Roadmap-note picker as two separate templates)** render as widgets with:
- **Priority as a colored left edge + word** — gold `#FFAE41` critical, Royal blue `#004AAC` impactful, grey `#888780` recommended (descending). The word rides beside the edge so priority is never conveyed by **color alone** (WCAG 1.4.1) — screen-reader and colorblind safe.
- **Impact and effort stack as one badge, top-right of each row** — not a second row under the description. Effort has its own arrow + colour scale (➡️ low / ↗️ medium / ⏫ high) in green/amber/red, distinct from impact's gold/blue/grey so the two axes never read as one measurement. The effort colours are a first pass, not yet CI-contrast-verified like the tier words above.
- **What before Why** — the title leads, the one-line description follows, full row width now that effort moved out of its way.
- **Selection is the single adopt path — only when there's a real action to adopt (Chair Review, 2026-07-04).** Checkbox multi-select + select-all (indeterminate state), whole-row click to toggle, selected rows tinted (`--bg-accent`); a bulk bar surfaces "Adopt selected as Program" and sends the pick back via `sendPrompt`. **No per-row add button** — the checkbox already *is* the adopt affordance. **Drag-to-reorder (new, 2026-07-27):** a grip on each row; dropping it renumbers every row live, so adopted rows send in whatever order they're currently sitting in, not the original data order.
- **Auditorium renders the identical body with every interactive affordance stripped** — no grip, checkbox, select-all, effort badge, or adopt button, no `<script>`. It is single-shot and self-closing (`triggers.md`): **the widget itself carries no control.** The Composer acts in the buttons that close the message, which offer the recommended Program (ruled 2026-09-29), or by typing `Program: n, m`, so nothing on the widget's surface needs to respond to a click. **Its rank cell reads number, bars, glyph, as in chat**, and not the coloured word the Note Picker uses (`protocols/widget-templates.md`). **This is a per-table judgment call, never automatic** — a reference table with no adoptable action doesn't grow controls it can't back.
- Sortable headers (`unfold_more` → directional arrow; priority sorts critical-first), a **clearable** live filter (✕ appears when filled), an empty state, and keyboard focus rings.
- **Default sort direction — descending, everywhere, no exception (Composer standing rule, 2026-07-05, ADR-102).** Every table sorts **descending** by its primary ranked dimension — most-significant first (impact / value / priority highest first; dates most-recent first; a bare name/label column descending too). This replaces the earlier mixed default (name columns A→Z, the Auditorium ascending). Nothing is ascending by default anymore.
- Icons are **Material Symbols throughout** — one icon language.

**Charts / data-viz** render via Chart.js (jsdelivr CDN) with:
- The **semantic color rule reused** — gold `#FFAE41` / Royal blue `#004AAC` / grey `#888780`, or `--text-accent` for a neutral single series. A chart and a table mean the same thing by color.
- **Flat styling** — no chart borders, gridlines from `--border`, tick/label text from `--text-secondary` (read via `getComputedStyle`) so it adapts to light *and* dark. Legend off, title as a caption above, integer ticks, rounded bars, no chartjunk.
- **Accessibility is the mandatory fallback** — a `<canvas>` is opaque to screen readers, so every chart ships an `aria-label` summary **and** an `sr-only` data table carrying the same numbers. The table is not optional polish; it is the only path to the data for non-visual users. This is the belt-and-suspenders made concrete.

**Diagrams** render as inline **SVG (not canvas)** — SVG carries `<title>` + `<desc>` and `role="img"`, so it is screen-reader accessible on its own (no separate fallback needed). Flat: token fills (`--surface-2`), thin strokes (`--border-strong`), labels ≥11.5px in `--text-primary`/`--text-secondary`; **persona colors only on persona nodes**; directional arrows via a `marker`; a `viewBox` for responsive scaling; no shadows or gradients.

**Forms & dashboards:**
- **Stat tiles** — a responsive grid of `--surface-2` cards: small muted label, large value (weight 500), optional sub-line. For status/KPI at a glance.
- **Forms** — a `<fieldset>`/`<legend>` group, **label above input tied by `for`/`id`**, helper text in `--text-muted` beneath, full-width token-styled inputs with focus rings, and a **single primary action** that submits back to chat via `sendPrompt`. Real HTML labels make it screen-reader native — no extra fallback required.

**Clickable choices / elicitation** — two tiers:
- **Native question** (`AskUserQuestion`) — for a single quick pick (2–4 discrete options) or a yes/no. The host draws the buttons; use it mid-conversation for one decision. Every binary the Composer owns is two buttons, never a prose "reply yes or no".
- **Elicitation form widget** — for when a skill needs *several* arguments at once (onboarding, minting a Key). A **locked shell** (header + `.elicit-group` rhythm + Skip/Continue footer, all pre-styled) with **open input shapes** inside each group. Standard rules: **infer first, ask least** (a one-question form beats five where four are answerable); **phrase every prompt as a question, not a field label**; **vary the format** to the content (plain pills for short labels, cards with a Tabler icon + subtitle for richer options, preview tiles for output pickers, `range`/`date` for quantities) — 3+ groups should not all be pills; **selection state is always blue**, semantic color (amber/red/green) only for cost/risk/success; the header and upload anthropicons are **fixed chrome, emitted byte-for-byte**; no `<script>`, no `onclick` — the shell auto-wires toggles, "Other" reveal, file upload, and submit. Answers return as one line to parse. For the orchestra's onboarding the subject is the **Composer Key** (the personal layer), so the header reads `"Composer Key details"` — not "Score Key": the *score* is shared and never personalized, the *Key* is the individual Composer's, and the header must make that ownership unambiguous.

**Composed widgets — derived standards (ADR-36).** These six are *compositions* of the base standards above, not new tools. Each inherits the design system (tokens, flat, Material icons, dark-mode, accessibility) and adds its own shape:
- **Timeline** — events on an axis, **newest first** (descending default). A vertical list with a connector line + dot per event, an `eid` label and title. For history: ADRs, sessions, milestones.
- **Kanban / board** — a CSS grid of state columns (`--surface-1`), each holding cards (`--surface-2`) with a title + tag, and a count badge in the header. For work-in-progress; the concrete form of the blackboard-coordination pattern.
- **Comparison matrix** — attributes as rows, options as columns, real `<th scope>`; one column tinted (`--bg-accent`) as the recommended/default. **Qualitative tiers, never faked precision** — a matrix implying benchmark numbers it doesn't have is worse than an honest relative one.
- **Interactive explainer** — a control (`range`/toggle) that live-recomputes a result and its explanation in JS, with `aria-live` on the output. Didactic: play a concept instead of reading it.
- **Tree / hierarchy** — nested rows with `border-left` guides and a colored dot per leaf (persona family colors). Structure at a glance; a cousin of the diagram standard.
- **Stepper / wizard** — a multi-step flow: **all steps stream visible, then a post-streaming script shows one at a time** with progress dots + Back/Next (never `display:none` during streaming). For onboarding longer than a single form.

**Roadmap-note picker retired 2026-07-27** — folded into Note Picker (ADR-197, see the interactive-tables entry above), not a separate composed widget anymore.

Fallback and accessibility follow the base standards — SVG/HTML are screen-reader native; only a chart's canvas needs the sr-only companion table.

**Fallback (honest):** the widget tool renders only in supporting clients. Where it can't, fall back to a markdown table or list. Attribution never depends on this — it is always a markdown line.

## Widget toolkit & fallback (ceinture-bretelles)
The orchestra displays through the `visualize`/`show_widget` tool, choosing the form by the data:
- **interactive** — tables with controls (checkbox/radio, bulk + per-row actions, sort, filter) and live state.
- **mockup** — forms, dashboards, device/modal UI. (Not attribution: voices are markdown lines.)
- **chart / data_viz** — Chart.js charts and D3 geographic maps, real data only.
- **diagram** — SVG flowcharts, architecture, sequence, decision trees.

**Belt-and-suspenders:** every widget has a **markdown fallback** — a table/list/prose — because widgets render only in supporting clients. The widget is the belt; markdown is the suspenders. A result is never lost to a client that can't render the widget. Call `read_me` (visualize) before the first widget each session; keep explanatory text in the response, the visual in the widget.

## Routing — content type → widget → fallback

The **text layer is GitHub-Flavored Markdown** (GFM) — headings, tables, lists, task-lists, code, links, blockquotes; no colour, interactivity, or HTML. Anything richer is a **widget** (`visualize`/`show_widget`), which renders only where the client supports it. Route results to a widget where the client renders them, or the GFM fallback where it doesn't. Attribution is exempt: always a markdown line, never probed.

| Content type | Show (widget) | Fallback (GFM) |
|---|---|---|
| Yes/no · 2–4 discrete pick | `AskUserQuestion` buttons | numbered options list |
| A musician **talking** (solo or multi-voice) | — (never a widget) | one markdown line per voice: `🎨 **UX Designer** — subtitle` |
| Musician roster / identity | identity cards | list with colour dots |
| Ranked / orderable set | interactive table + Program | numbered table |
| Options compared | comparison matrix | table |
| Numbers / trends | Chart.js chart | table (+ sr-only table) |
| Process / architecture / flow | SVG diagram | steps list |
| History (ADRs, sessions) | timeline | list, newest first |
| Work states | kanban | table by column |
| Hierarchy / structure | tree | nested list |
| Several inputs at once | elicitation form | numbered questions |
| Live-recompute concept | interactive explainer | worked example |
| Status / KPI | stat tiles | table |
| Reasoning / the "tell" | — | plain GFM |

**This applies to the orchestra's own turns, not only results handed over.** A musician *talking* — solo or multi-voice — is always a markdown attribution line, never a widget. Show-don't-tell governs how the orchestra itself speaks; for attribution specifically, plain and reliable beats rich and fragile.

**Attribution must not go silent.** The historical drift was routing every voice through a widget, then quietly dropping back to unattributed prose when the widget was slow — caught live three times. Cards are not an attribution surface for exactly this reason: a format that cannot fail to render means so an unattributed voice is now a plain omission with no excuse behind it. Every voice, every send, one markdown line.

- **A musician's flag, alert, or warning gets its own attribution line**, and **any multi-voice exchange gets one line per distinct position** (or one shared line if they agree). This is what a Composer needs to read first, not skim past in a wall of unattributed prose.
- **Any table matching a routing-table row is attempted as a widget before the GFM fallback**, not the reverse. Defaulting to markdown because a widget "felt like overhead" for a routine classification or reference table is exactly the drift this closes.
- **The mode-echo tag (invariant 4) is a separate line, above the attribution line, never folded into it.** A solo turn's own voice line still opens `🎨 **UX Designer** — design & UX`; the mode echo — `[Solo: UX Designer]`, `[Program 3,1 — on note 2]` — is a distinct line before it, not a substitute and not merged in. Found missing in a harness run (2026-07-17, ADR-148): a solo response opened straight into the voice line with no separate mode-echo line at all.

**Ownership:** the **Strings** (UX Designer + Content Designer) own this surface — Content Designer the text (GFM), UX Designer the widgets and the routing.

## The instruments (didactic — the Composer is new to AI)
- **Interactive choice** = the harness's question widget: 2–4 options, single/multi-select, always a type-your-own escape, interactive sessions only. Every option carries a verdict tag in its label — `(Recommended)` / `(Viable)` / `(Not advised)` — recommended first (Rule 1).
- **Inline visual** = a render tool that draws SVG/HTML (diagrams, mockups, charts) directly in chat.
- **Text** = the "tell." Use it for open-ended things and for detail *on request*.

---

## Provenance and what is missing here

**Taken from the running skill's own reference.** Two things a reader should know
before relying on it.

⚠️ **This paragraph said `widget_templates.md` is not in this library. It was true for one day.**
Written 2026-08-27; the page landed 2026-08-28 as `protocols/widget-templates.md` and nobody
re-read the sentence for a fortnight (`#85`). **The markup is here**, screened — the persona map,
the four blocks, and the palette as a set of stepped values with no brand named.

**So both halves are here now: the spec on this page, the markup on that one.** What still does not
travel is the *derivation* — whether stepping a family's hues from a house anchor is anyone else's
to reuse is that estate's call and not this page's. A reader implementing this contract supplies
their own tokens; the *rules* about them — never colour as the sole signal, a word beside every
coloured edge, an `sr-only` table behind every canvas — are all here and are the part that matters.

**The Score Key is deliberately absent, and this page is the reason it can be.** The section
*Per-Composer overrides* above is the mechanism: **the rules on this page are defaults, and each
Composer transposes them into their own key.** What you are reading is the shared contract. One
estate's actual transposition — its attribution line count, its language mode, its density
preferences — lives in that Composer's own file and is not published anywhere. **If key material
travelled, it would be everywhere.**

**Internal paths are the source repo's coordinates** — `docs-site/`, `time.md`, `SKILL.md`,
`triggers.md`, and the ADR numbers throughout — kept verbatim rather than remapped, for the reason
given on `graph/grand-ensemble-graph.md`.
