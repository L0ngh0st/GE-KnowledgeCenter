---
okf_version: 0.2
---

# GE-KnowledgeCenter — index

Every page an agent should fetch — what it covers, who published it and when.
**Read this before fetching anything but `start.md`, which sends you here.** If a subject is not listed here, the library does not
cover it — say so rather than guessing a path. A 404 means the path was wrong, never that the
knowledge is absent.

**A bare filename in these pages is a provenance marker, not a path.** Several pages cite the
sibling names of the estate that produced them — `roster.md`, `patterns.md`, `protocols.md`,
`agent_*.md` and others. **They are not fetchable and are not meant to be**: they record what was
read, in that estate's own coordinates, and inventing a correspondence would assert a derivation
nobody made. **Only the paths listed in the tables below are fetchable.** If a reference has no
directory, it is history; if it has one and is not in a table below, report it rather than fetching
it. `check_links.mjs` in this bundle holds that line for `.md` and `.json`
references only. **It does not read script names at all** — `scripts/` is declared provenance and `.mjs` is
outside its pattern — so the script names cited across these pages are provenance by construction, never links
it has checked and passed. **And every `*.mjs` at this bundle's root is an exception to the history rule**, because those are
runnable files here rather than another estate's coordinates. **The rule is the location, not a
list** — `ls *.mjs` is the authority, and what follows names only what each kind *does*.

**Three fail a merge:** `check_okf.mjs` reads conformance and, since 2026-09-23, coverage (the index
against the disk, and new rows against the routing card in `start.md`), `check_links.mjs` reads resolution,
`check_frozen_counts.mjs --strict` reads whether a live page states a corpus count the graph
contradicts.

**The reporters never block** — `sweep_links.mjs` sweeps outward addresses; `check_glossary_gap.mjs` lists the words this library leans on and the glossary does not define; `check_corpus_freshness.mjs`
asks whether this bundle's copy of `graph/grand_ensemble.json` is still the corpus's, **and it takes
the corpus's location as an argument because this library carries no estate's address**;
`map_pages.mjs` joins these pages to the corpus; `rank_residency.mjs` weighs what a page costs to
hold against what it answers; `card.mjs` returns a body as a card; `tracing_floor.mjs` draws the way
in at the start of a session in this repository. `build_manifest.mjs` writes `manifest.json`, which records for every page its length, its line count, its last 48 characters and its hash, so a transport that may cut a page without saying so can show it did not (`--check` reads it and never writes); it is not a gate. `check_screening.mjs` reads every surface both hosts publish (pages, labels, milestones, releases, issue and PR bodies, comments) for what floor §3 forbids. **Its terms live outside every repository**, because a list of what must never be published, committed here, would publish it, and a hit prints the term's line number, never the term. With no terms file it answers *could not look*, never *clean* (`#166`).

**`render_solar.mjs` writes always**, drawing `mandalas/solar-deep.svg`, `solar-orrery.svg` and `solar-faceon.svg` from the same
graph — three projections of one construction, compared side by side in `mandalas/solar-variants.html` —
and `mandalas/corona-ring.svg`, `corona-cloud.svg` and `corona-named.svg` under `--corona=`, three
treatments of the one band a projection choice does not settle, compared in `mandalas/corona-variants.html` — a picture is an artefact rather
than a measurement, and it is kept separate from the analysis scripts for that reason. **Those** read
`graph/grand_ensemble.json` and write nothing at all, one proposing **hypotheses**, one measuring
whether this corpus carries the stability signature of a natural network, one ranking the
bodies that sit furthest from what the structure predicts, one measuring how the warrant border
couples protocols to principles, one asking what KIND of thing each imbalance is, and one measuring
what changes when the Composer is added to the graph as the centre the corpus does not contain.

*De-frozen 2026-09-11 (`#42`), on its third failure. This clause used to enumerate the scripts and
carry its own count: it said **eight** while enumerating five, corrected 2026-09-07 when the ninth
was added, and said **eleven** when there were fifteen. **Extended three times without its own
arithmetic being re-read** — the defect this index records against other pages, in itself, and the
reason the list is now a location rather than a sentence. `check_frozen_counts.mjs` cannot see this
class: the noun was `bare names`, not a corpus count.*

**And a provenance path may have a living sibling here.** The extraction remapped the files without remapping the
cross-references, so **18 of the 48 provenance citations in these pages name a document this library also holds
under a different path** — `brain/orchestra_prior_art.md` is `method/orchestra_prior_art.md`,
`agents/tools/register.md` is `tools/register.md`, `skill/grand-ensemble/references/triggers.md` is
`protocols/triggers.md`, and fifteen more. **Before reporting a provenance path as unfetchable, match its basename
against the tables below.** The citation is still not rewritten: the two are the same subject in two estates'
coordinates, not proven to be the same text, and inventing that correspondence is what this section forbids.
`check_links.mjs` cannot catch this — `brain/`, `agents/` and `skill/` are in its skip list, by design.

**One estate page is deliberately absent** and will stay so: the occupancy roster, whose portable
half already travels as `tools/chair-levers.md` while the rest is one estate's own seating. Pages here
cite it by bare name for exactly the reason above. *(The Figma product-surface audit was the second,
kept home because it named an employer's systems. It was adopted on 2026-10-02 as
`tools/figma-surface.md`, rewritten without them, `#189`.)*

Fetch a page with — a live address, and the shape for any other:

    curl -s https://raw.githubusercontent.com/jkornobis/GE-KnowledgeCenter/main/start.md
                                                                            ^^^^^^^^ any `Page` from the tables below

*It was written with a `<Page>` placeholder until 2026-09-07, which made it the only address
`sweep_links.mjs` has ever reported dead here: the sweep resolves what is written, and what was
written was a directory. A template that cannot be checked is indistinguishable from rot, and the
fix is an address that is both.*

## Before this page — `start.md`

**`start.md` is fetched first, and it hands off to here.** It says what an orchestra already holds
before its first answer, what it reaches for and in what order, what changes when it leads a
repository, and what a failed fetch means. This index remains the only route into the library; the
boot page is what tells an instance to open it.

| Page | Covers | Serves | Published |
|---|---|---|---|
| `start.md` | What an orchestra already holds before its first answer, what it fetches first and in what order, what changes when it leads a repository, and what a failed fetch means. | every instance, named or not | 2026-09-06 |
| `introduction.md` | A short introduction for a person meeting GrandEnsemble for the first time: that it is a way of working with an AI as twelve role lenses in one conversation, with you as the Composer who authors and judges; the four instrument families and the two seats outside them; the nine commands worth knowing first and what each does; what the Composer Key is and why it stays yours; what the orchestra will not do alone; and where to read next — an explanation that routes to the pages that hold each rule and restates none of them | all twelve chairs | 2026-12-07 |

**Nothing here has been re-audited yet.** Every page is `status: draft` and carries no `verified`
field, which in OKF terms is the *unverified* tier: published by the estate that wrote it, not
independently confirmed. `Published` below is the date the page last changed in its home repo.



## The Agile Facilitator travels first — what must be resident, and what is fetched

**This library assumes a traveler.** The Agile Facilitator arrives holding a floor, routes, and then
each musician goes deeper on demand. **Reading order is therefore not the order of the sections
below** — it is: floor first (already held), then the chair, then the chair's tools.

**The floor is the part that cannot be fetched.** A rule that governs *how* an answer is formed has
to be true before the first token; fetched, it arrives after the response it was supposed to shape.
**A rule fetched by the thing it constrains is not a constraint.** These are published here so they
can be read and cited — never so they can be loaded at runtime by an orchestra that needs them
already in hand:

| Resident rule | Published at | Why it cannot arrive late |
|---|---|---|
| **Minimum Duet** — no output from a single voice unless a solo was asked for | `protocols/orchestra-protocols.md` | it decides how many voices answer, before any of them do |
| **Concert Quorum** — which ensemble a request earns | `protocols/orchestra-protocols.md` | same: it is the routing decision itself |
| **Independent Verification (invariant 3)** — personas in one context are not corroboration; only a real subagent buys independence | `protocols/orchestra-protocols.md` | an orchestra that fetches this has already trusted its own agreement |
| **Honest but kind** — the register every exchange is spoken in, chair-to-chair included | `principles/core-principles.md` | it shapes how a sentence is formed, so it cannot arrive after it |
| **The Agile Facilitator is an agent, not the Composer** | `principles/core-principles.md` | authorship is claimed in the first sentence or not at all |
| **A choice offered is a bug** — the determinable / authorship gate | `principles/core-principles.md` | it fires on the way in, deciding whether to act or ask |
| **Response calibration** — read the mode before answering | `principles/core-principles.md` | depth is chosen before content exists |
| **Make self-questioning, not proving someone wrong** — challenge a party that can re-derive with the question, never the verdict | `principles/core-principles.md` | a comment is formed before it is sent, and a verdict cannot be un-passed |
| **The presentation gate** — the message costs the Composer the decision and nothing else; everything behind it is record | `protocols/presentation-checklist.md` | it runs before send; a gate that arrives with the message is not a gate |

**Everything else in this library is a lookup**, reached **when a task turns on a fact about a
surface** — which is this repository's own wording, from `README.md`, and it is task-shaped on
purpose: `chairs/the-twelve-chairs.md` for the routing table itself, then a chair's canon, a tool's
real capabilities, a protocol that fires in response to something already recognised, the mandala
borders, the graph.

⚠️ **This sentence used to read *"reached when a question arrives"*, and that wording had a hole
large enough to lose a deliverable through.** **Producing is not answering.** An instance that
believes it is assembling rather than being asked can satisfy a request-shaped rule honestly and
still read nothing — which is what happened on 2026-09-04, recorded in issue #23: a complete board
was built on the Figma surface having fetched **zero** pages from this library, and it carried five
layout defects of exactly the kind the unread page exists to prevent. Reachability was never the
problem; both fetches returned 200 on the first attempt when they were finally tried.

**So the trigger is the work touching a subject, not a question arriving about one.** **Building on a
surface is a task that turns on facts about that surface** — its real capabilities, its limits,
the defaults it must beat — and the page governing it is owed *before* the first thing is made, not
after the result is judged.

**The correction is a reconciliation rather than a new rule.** `README.md` already said *"fetch on
demand, never on principle — open a page when a task turns on a fact about a surface"*, and this
index had drifted to a narrower shape. **The library held the right rule on the page a traveler is
not told to fetch first.** What changed here is that the two now agree.

**The Agile Auditor is the open question in this design.** Invariant 3 says its independence cannot
exist in-context — it *is* the same model — so the long-term intent is a dedicated entity running
outside the orchestra entirely. Until that exists, the rule saying so is floor: it is the one rule
whose whole job is to stop the room trusting itself.


## Tools — what an instrument can actually do

**The lineage index is the way in.** `tools/lineage.md` gives each chair its origin, the leap
that changed it, and the instrument that carries that leap now — the tool pages below hang from
its fourth column.

**Addressable directly.** A tool page is reached by its own path, not through the chair that uses it —
and each page names the chairs it serves, so the link runs both ways.

⚠️ **`Published` in the table below is the last edit, never the audit** (`#145`). The audit date is
the page's own `Audited` line, and the two drift apart: on 2026-09-23 a reader took
`figma-mcp-desktop`'s 2026-09-22 for a re-audit, and the page still says `Audited 2026-07-04`.
**Read the page's own line before calling a tool page fresh.**

| Page | Covers | Serves | Published |
|---|---|---|---|
| `tools/sigstore-cosign.md` | Keyless signing and provenance for artifacts: why the CLI's own Context7 entry scores Low, a supply-chain tool carrying a supply-chain dependency, and a user community invisible from either route | Software Architect, Reliability Engineer | 2026-12-07 |
| `tools/figma.md` | The one page an orchestra fetches first for anything Figma: every page this library holds on the surface, keyed by what the work needs, plus the identity table that tells the three MCP servers apart by their parameter shape, and the account flags to read before planning around a newer feature | UX Designer, Design Engineer | 2026-09-21 |
| `tools/figma-mcp-remote.md` | The fileKey-scoped Figma MCP servers: 42 tools listed live 2026-10-24 (37 recorded 2026-09-22, 33 before that), Generative Plugins as a whole new MCP-reachable family, shaders gaining write, and a re-audit forced by the calendar rather than by a finding | UX Designer, Design Engineer, Content Designer, Accessibility Specialist | 2026-10-24 |
| `tools/figma-surface.md` | What Figma's own product does when driven by eyes and hands rather than MCP: the agent's web fetch and Bash tool measured, its Bash boundaries probed, Skills as single-file uploads with update-in-place and a YAML gate, plugins the MCP cannot invoke but a browser can see, connectors, and Eyes First — on one tenant, partial, probe 4 pending | UX Designer, Design Engineer, User Researcher | 2026-10-24 |
| `tools/figma-code-layers.md` | Figma's code layers, the interactive code that sits on the canvas: what Figma's help page says they are, the five ways in, editing, extracting back to design layers, the MCP import, access and AI credits, the limits it states and the long list it does not — read from first-party pages on 2026-11-11 and never probed, with the status held at open beta | UX Designer, Design Engineer, User Researcher | 2026-11-11 |
| `tools/figma-mcp-evolution.md` | The Figma MCP server as a timeline: 27 tools in July 2026, 33, 37, 41–42, then 55–56 names on 2026-12-14, with what each step added (shaders, motion, generative plugins, code layers, Specs, custom skills, Weave), what stayed beta, what Figma's own pages do and do not date, and a tool-by-tool table of what was run, read only, or never run on one scratch file on 2026-12-14 | UX Designer, Design Engineer | 2026-12-14 |
| `tools/figma-mcp-desktop.md` | The Figma MCP server inside the desktop app, reached over a loopback port on the machine that runs it: ten tools, none taking a fileKey, half with no declared parameters at all — live-audited 2026-10-24 from a session on that machine, after five passes from the tower that structurally could not reach it | UX Designer, Design Engineer | 2026-10-24 |
| `tools/i18next.md` | The FR/EN parity engine: one open issue on 2026-12-02 (two on 2026-08-23) against 1,472 Stack Overflow questions, and three of the top six are one problem — markup inside a translated string | Content Designer, Design Engineer | 2026-12-02 |
| `tools/jira.md` | Jira at logic level rather than project level: the fetch route that works and the two that fail, the primitives a work item and a board actually are, and the craft slots left deliberately empty until an orchestra has experimented with a real instance | Product Owner, Software Architect, the whole room | 2026-09-01 |
| `tools/lineage.md` | Twelve chairs, each with the origin it started from, the leap that changed it, the current best-in-class, and the years between the two — the index a chair's tool pages hang from | the whole room | 2026-09-24 |
| `tools/style-dictionary.md` | The transform step of the token chain, and the direct descendant of the design-tokens leap: an eight-year-old architectural issue, and a mirror that scores 33 against the repo's 80 | Design Engineer, UX Designer, Software Engineer, Software Architect | 2026-12-02 |
| `tools/tokens-studio.md` | The authoring end of the token chain: exports that silently lose resolution, no group-level description, and a tag with zero questions whose friction is filed under the tool downstream | Design Engineer, UX Designer | 2026-12-02 |
| `tools/vitest.md` | The highest Context7 benchmark in this library and the only one to rise sharply: 907 questions on 2026-12-02 of which the top five are all config and module resolution, not a single assertion among them | Software Engineer, QA Engineer | 2026-12-02 |
| `tools/web-research.md` | The chair whose output is findings and sources, and the arm that supplies them: three routes that fail differently, a refusal that is about the instrument, and why a search result is testimony rather than transcript | User Researcher | 2026-12-07 |
| `tools/mcp-and-subagents.md` | MCP registration is per agent, one product can present as several servers, and a real subagent is the only mechanism that buys genuine independence — with the precondition that gates asking for one | Agile Facilitator, Agile Auditor, Software Engineer, Product Owner | 2026-12-07 |
| `tools/agile-auditor-instruments.md` | The five scripts around the Agile Auditor's seat, written from the Workshop's own account of them: a transcript condenser and a pattern checker that asks a local model, a decision counter, a ruling-trace check and a blind scoring sheet; each with what it reads and returns, what was tested and when, what it cannot see and which chair it serves, with the finding that only two serve the Auditor, that its independent body cannot run when no local model is served and nothing reports it, and that the blinding sheet does not mask a draft naming its visitor |
| `tools/axe-core.md` | The accessibility engine underneath most of the field: what it implements, its ~30-40% ceiling, defects from the tracker and friction from Stack Overflow, and the closed shadow DOM it cannot reach | Accessibility Specialist, QA Engineer, Design Engineer | 2026-12-02 |
| `tools/openproject.md` | The planning surface above the issue tracker, read from its 18.0 documentation and by a read-only live account: how a request authenticates, work-package types and parent and child links, versions as a roadmap, roles, which pull-request integrations exist, and what only a write can settle | Product Owner, Agile Facilitator, Software Architect | 2026-12-15 |
| `tools/opentelemetry.md` | Traces, metrics and logs over OTLP: why every language SDK outscores the neutral spec, three Collector bugs of which one has since closed, and 1,407 questions that are all boundary questions rather than defects | Reliability Engineer, Software Architect, Agile Facilitator | 2026-12-02 |
| `tools/zod.md` | Runtime validation at the trust boundary: 119 open issues on 2026-12-02 (58 on 2026-08-23) and a genuine zero open bugs, unknown keys passing by default, and the largest Stack Overflow view counts in this library | Software Engineer, Software Architect, QA Engineer | 2026-12-02 |
| `tools/playwright.md` | Cross-browser E2E on one API: what it verifies, 40 open issues on 2026-12-02 after a closing sweep (141 on 2026-08-23) and no bug label, and 3,501 Stack Overflow questions topped by something the API deliberately does not offer; and since October 2025 the agent layer the page did not cover: Agents, a CLI with skills and WebMCP, read from the vendor's pages and not run | QA Engineer, Accessibility Specialist, Design Engineer, UX Designer, Reliability Engineer | 2026-12-03 |
| `tools/storybook.md` | The component workbench where a variant becomes a runnable story: 1,130 of 1,572 open issues carrying the bug label on 2026-12-02, three sampled and all three still open, and friction that is all build pipeline rather than authoring | Design Engineer, Software Engineer, QA Engineer | 2026-12-02 |
| `tools/git.md` | The substrate this library runs on rather than a tool it uses: the exit mechanic that is a deleted index row plus a revert, the branch as the unit of the delivery rule, a defect route that is not GitHub, and 153,601 questions on 2026-12-03 (153,621 on 2026-09-01) whose top eight are mostly about undoing | Software Engineer, Software Architect, the whole room | 2026-12-03 |
| `tools/wekan.md` | The kanban surface an agent can read and must not trust: HTTP 200 on success, on no token and on routes that do not exist; writes acknowledged and never performed; and a list created through the API that is never drawn | Product Owner, Agile Facilitator, Software Engineer, User Researcher | 2026-09-06 |
| `tools/excalidraw.md` | Excalidraw as a drawing tool GE can use: a hand-drawn whiteboard, and its official MCP server that streams drawings into a chat as an interactive app, hosted by the vendor or deployed by you; written from the project's own repositories, not from any machine, so what is read, what is documented and what is not run are kept apart |
| `tools/forgejo.md` | The forge an orchestra records on: correct HTTP semantics where the kanban surface has none, bidirectional issue dependencies, boards absent from the API entirely, and issues an agent can create and never delete | Software Engineer, Software Architect, Product Owner, Agile Facilitator, User Researcher | 2026-12-07 |
| `tools/amazon-quick.md` | AWS's chat-and-agents workspace, read from four vantage points and none of them this library's own hands: a web tenant driven through a browser extension, a custom agent carrying an orchestra's floor, the desktop app reporting on itself, and 1,139 pages of the vendor's guide in which the model that answers is never named | User Researcher, Product Owner | 2026-10-06 |
| `tools/README.md` | What a tool page records and why: the vantage point a reading was taken from, its verification state, the four-rung ladder a claim climbs (documented, listed, run, reproduced), and the three layers that stop a toolset being hand-rolled | the whole room | 2026-09-24 |
| `tools/_template.md` | The skeleton a Tool Audit fills: chair and lever, lineage, Context7 id resolved rather than recalled, defects and friction from two named routes with the friction's class, and limits marked tool or reasoning | User Researcher | 2026-08-16 |
| `tools/claude-desktop.md` | Claude Desktop on Windows: the 1024-character skill-description limit, .skill as a zip of a directory, a menu that is not the registry, and why a shell-side localhost is not the machine | the whole room | 2026-08-22 |
| `tools/register-sweeps.md` | The dated passes over the lever register: sweep 1 of 2026-08-05 and its scored candidates, sweep 2 of 2026-09-04 and what it was obliged to do — kept as the record of how the register came to say what it says, and correct only as of those days | the whole room | 2026-12-07 |
| `tools/register.md` | The lever register: what leaps exist and which seats they serve, judged by six questions — lineage, posture, health, grip, why, licence — plus the seams no tool crosses yet | User Researcher, Product Owner, Software Architect | 2026-12-07 |
| `tools/chair-levers.md` | The taijitu model behind every tool page: what a chair requires versus what an occupant carries, the bar a lever must clear to become a seat's canon, and four dated rulings on which chairs break without which lever | the whole room | 2026-12-07 |
| `tools/context7.md` | Context7 MCP: on-demand version-pinned library docs — keyless runtime, free-tier limits, the coverage boundary it does not cross, and one tool name still marked UNVERIFIED against the live re-audit the page says it is owed | the whole room | 2026-08-16 |
| `tools/pdf-reading.md` | Reading a PDF on a Claude Desktop machine: four routes tried, one worked — and why a viewer that displays a document returns nothing to the orchestra | the whole room | 2026-12-07 |

### Lever indexes — one per musician, keyed by intent

**Keyed by what you want, not by what the API offers.** Every row names the plausible wrong
default it exists to beat. Two exist; the other ten chairs have no index yet, and an index
written before its musician has handled the instrument is plausible documentation, not craft.

| Page | Covers | Serves | Published |
|---|---|---|---|
| `tools/yang/ux_designer.md` | UX Designer lever index for Figma: seven intents keyed to the Plugin API call that serves them, each row naming the tempting wrong default it exists to beat | UX Designer | 2026-08-16 |
| `tools/yang/design_engineer.md` | Design Engineer lever index for the token crossing: Figma Variables and Code Connect keyed by intent, each row naming the default it must beat, plus the trap in publish --force | Design Engineer | 2026-08-16 |
| `tools/figma-method.md` | Eyes first and code second: the working loop for a design surface, what the eyes read in a structured file, and why text-only spatial reasoning collapses as a layout grows | the whole room | 2026-09-24 |

## Chairs — what a seat knows

| Page | Covers | Published by | Published |
|---|---|---|---|
| `chairs/the-twelve-chairs.md` | What each seat is, the four instrument families, the routing table that turns a request into an ensemble, which chairs an Auditorium on a topic (presentation, code, strategy, deployment stability) or a family flag (strings, woodwinds, brass, harp) convenes, and the canonical duets — the layer a traveler needs before any chair's references are worth opening | jkornobis | 2026-08-26 |
| `chairs/references-candidates.md` | Ten chairs carry a field-reference file and two do not; this assembles the candidates for both so the Composer can tier rather than gather — what the corpus already binds to each chair, what this library already holds, and external sources with every address verified to resolve, with the tier column deliberately empty | UX Designer, Design Engineer | 2026-09-10 |
| `chairs/skills-candidates.md` | For each of the twelve chairs, the skills the first-party repository, a community curated list and third-party directories name for its field, with every address either verified to resolve on 2026-11-20 or marked as a lead that was not opened; the eleven first rows and the eight leads opened and read that day were all tiered by the Composer on 2026-11-20, and no skill was installed or run | all twelve chairs | 2026-11-20 |
| `chairs/skill-directory.md` | The directory at the door of the building: twenty-two skill agents across all twelve chairs, each with its address, a pinned version, the tier the Composer gave on 2026-11-20, a caution where the skill runs code, and a jam result — nine visited between 2026-11-29 and 2026-12-10, eight scored blind by him on his two scores and one, on code, on a design question with an independent read (five preferred over GE alone, all five ruled worth jamming with, four lost to GE alone, all four ruled not needed where the family has a method), thirteen unvisited whatever their reputation; with the rule the five visits support, that a visitor helps where the family has no clear method to act and to expose results, and the packaging rule that the existing world goes first — one run each, one scorer, one model family; no skill was installed outside the Workshop's box; each row's form (instructions only, bundles scripts, or tool-backed plugin), since a visit in the read-only box can measure only the instructions |
| `chairs/chair-tools-and-visitors.md` | A study of the twelve chairs against three layers: what a chair knows (its field references), what it uses (the tool pages and the levers its seat requires) and what it can call (the visitor directory); with the finding that the two chairs whose seat breaks without a tool are the two whose visitors cannot be measured in the read-only box, that every visitor win so far sits on a chair with no established method, and a reading of the Agile Auditor's seat, whose instruments are the Workshop's scripts and not this library's |
| `chairs/tool-visitor-address-list.md` | A list keyed by tool, not by chair: for the tools the library already pages, the skill or server trained on that tool, its address, who publishes it, its form and what was read at the address; written to hold only what GE needs to call a visitor and nothing of how the tool works, since the visitor holds that; with the finding that eight of the eighteen rows have a vendor-published agent surface, that the Jira one carries sixteen skills, and that the rest are community work to be read before use |
| `chairs/tool-gaps.md` | A study, one chair at a time, of the tools the library does not yet page that a chair could gain, led by the visitors trained on them; the chairs read so far are the QA Engineer, whose references name two tools with no page (Pact, Chromatic), with a candidate and a neighbour's added from search, the Accessibility Specialist, whose three gaps have no vendor visitor, the Product Owner, whose gaps are methods served by community skills at scale, the Software Architect, whose only vendor server found is archived, the Content Designer, whose UX-copy gap is the one visitor found that a read-only visit can hold today, and the design pair, whose library is single-vendor and whose motion seam already has a visitor; each gap carries its visitor, address, publisher and form and what was read; a study that proposes nothing for the register and tiers nothing; ten of the twelve chairs read in all, the Reliability Engineer's vendor servers needing an instance the library does not know the estate runs |
| `chairs/jam-list.md` | A list of experiments worth running per chair, assembled 2026-11-20 from research papers, datasets and one news article: each item names its source with an address that resolved, says what the source is and how firm it is, and gives a cheap test as a count with the Composer or a baseline as the judge — unranked by the orchestra, tiered by the Composer on 2026-11-20, with three runs recorded (the Agile Auditor classifying twelve logged faults, 8 of them failures to check before asserting; the Agile Facilitator scoring three Grand Auditorium runs by milestones, 14 of 15 met; the Product Owner scoring ten issues on three criteria, 20 of 30 met) | all twelve chairs | 2026-11-20 |
| `chairs/accessibility_specialist_references.md` | Living reference notes for the Accessibility Specialist's field | jkornobis | 2026-08-16 |
| `chairs/agile_auditor_references.md` | Living reference notes for the Agile Auditor's field | jkornobis | 2026-08-16 |
| `chairs/agile_facilitator_references.md` | Living reference notes for the Agile Facilitator's field | jkornobis | 2026-08-16 |
| `chairs/content_designer_references.md` | Living reference notes for the Content Designer's field | jkornobis | 2026-08-16 |
| `chairs/engineer_references.md` | Living reference notes for the Software Engineer's field | jkornobis | 2026-08-16 |
| `chairs/product_owner_references.md` | Living reference notes for the Product Owner's field | jkornobis | 2026-08-16 |
| `chairs/qa_engineer_references.md` | Living reference notes for the QA Engineer's field | jkornobis | 2026-08-16 |
| `chairs/reliability_engineer_references.md` | Live-docs currency layer for reliability and runtime: Kubernetes, SLOs and error budgets, OpenTelemetry, IaC, GitOps, FinOps, incident practice | jkornobis | 2026-08-16 |
| `chairs/software_architect_references.md` | Living reference notes for the Software Architect's field | jkornobis | 2026-08-16 |
| `chairs/user_researcher_references.md` | Living reference notes for the User Researcher's field | jkornobis | 2026-08-16 |

## Protocols — how the work is run

| Page | Covers | Published by | Published |
|---|---|---|---|
| `protocols/library-conventions.md` | The house rules that were carried inside the index and are now one hop away: which instance is speaking and how it says so, where this library writes and where it publishes (Forgejo first, then GitHub, and the two heads compared), and the three conventions a page obeys about its own claims — a measurement carries its reference, a record says so, and provenance stays while autobiography goes | the whole room | 2026-10-25 |
| `protocols/orchestra-protocols.md` | The Concert Quorum and the five-tier effort ladder, the Delegation Brief, personas versus real subagents and their economics, Independent Verification, the routing table, the Definition of Done, Spotlighting — plus the spawn gate, the risk-tier re-ask, Lots, the runtime spot-check and the roadmap cadence, Chamber, Echo and Antiphony, and Execution discipline | the whole room | 2026-08-28 |
| `protocols/presentation.md` | The contract for how a result reaches the person who asked: the one logic every rule derives from, Rule 0 on whether a choice exists at all, the surface-to-decision-shape mapping, the routing table from content type to widget to markdown fallback, and the per-Composer override mechanism with the one thing it may not override | jkornobis | 2026-08-27 |
| `protocols/presentation-surfaces.md` | Three surfaces and the one question that picks between them: the message carries the decision, the page carries the explanation, the table carries the data — plus the named authority to defer to when no rule here covers the case | Content Designer, Agile Facilitator | 2026-09-08 |
| `protocols/presentation-checklist.md` | The message costs the Composer the decision and nothing else; everything behind it is record. Ten checks derive from that one logic — determinable or his, attributed, actionable, ended in one of six shapes, opposed with the steelman first, counted, named once, the result on the first line, progress restated, and an estimate given as a count — plus the three acts that separate admitting an error from telling it, and the quorum that decides what is worth surfacing at all | jkornobis | 2026-08-27 |
| `protocols/pane-guard.md` | Four registers for a surface the orchestra can both read and act on: what the Browser pane is and where it does not exist, the same four registers mapped onto the terminal, green through black, Spotlighting turned from a reading discipline into an actuation one, and the measurement proving no property of the instrument stands between a read and a commit | jkornobis | 2026-08-29 |
| `protocols/agile_facilitator_score.md` | How the router reads intention rather than keywords: the interpreter model, the six response modes, the chat triggers, and conversation versus execution | jkornobis | 2026-08-17 |
| `protocols/orchestra_test_harness.md` | Testing a multi-agent system's own behaviour: BDD scenarios, the invariant and capability eval sets, the standard grader prompt, and why a grader must be constant | jkornobis | 2026-08-17 |
| `protocols/session_journal.md` | The episodic memory layer above indexed memory: what a session journal entry captures, where it lives, how a ranked table is recorded whole before any row is played, and how a later session re-orients from it | jkornobis | 2026-08-22 |
| `protocols/sync_protocol.md` | Shipping a change safely: test, refactor, test, review, sync, test the sync — effort-tiered, with the gate owner named at each step | jkornobis | 2026-08-16 |
| `protocols/chair-review.md` | How a proposed addition to a chair's knowledge is judged by the Agile Auditor, User Researcher and Product Owner rather than by the chair itself, with a Keep/Revise/Drop verdict and a gate that stops the build until the Composer's next word | jkornobis | 2026-08-28 |
| `protocols/tool-audit.md` | The one-time, file-backed setup step for deploying onto a new tool: critical facts verified this session rather than recalled, recommended skills proposed rather than applied, a per-page re-audit clock that a default must admit is a default, and the ten-step sequence for a re-audit when a vendor ships, with the rule for when a page's Audited date moves | jkornobis | 2026-08-28 |
| `protocols/tool-discovery.md` | How the orchestra finds what it cannot reach: the six questions that judge a candidate — lineage, posture, health, grip, why, licence — who gathers, who weighs, who validates, and why the protocol never installs anything | jkornobis | 2026-08-28 |
| `protocols/onboarding.md` | One move before anything else — ask the Composer to call their Key, because the orchestra can detect one and never open it — then, only if none is in play, two questions and no more | jkornobis | 2026-08-28 |
| `protocols/triggers.md` | Full semantics and response formats for every typed trigger, including End Day GE and New Day, the rule that a mode persists only by being echoed, and why breadth is a single-shot Auditorium rather than a sustained mode | jkornobis | 2026-09-24 |
| `protocols/endings.md` | The closed list of ways a turn may end: an irreversible action to authorize, a question, a stated doubt, the Composer's task list, a Definition of Use Case, and since 2026-09-30 the day is closed; why the list is closed, and which turns the question-box gate lets end in plain text | Agile Facilitator, Content Designer | 2026-09-30 |
| `protocols/persona-map.md` | The one table every attribution line reads: each musician's emoji, Material icon, dark and light dot colours, family and subtitle, plus the family and tier colours, split out of the widget templates so attributing a voice costs one small fetch | the whole room | 2026-09-24 |
| `protocols/widget-templates.md` | Four blocks of markup reproduced verbatim — Note Picker, Auditorium, stat tiles and the coverage matrix — so a widget is rebuilt rather than reinvented; the persona map they colour from is its own page since 2026-09-24 | jkornobis | 2026-09-24 |

## Tutorial — learning by doing, and there is one

**Ruled 2026-09-09: this library should teach.** A tutorial is not a longer how-to — it serves a
reader who has neither the domain nor a goal, so it needs a named learner, a safe first task and an
outcome the learner can verify without asking anyone. **This one has all three because the gates
supply the third.**

| Page | Covers | Serves | Published |
|---|---|---|---|
| `tutorial/first-contribution.md` | The first tutorial in this library: an instance that has never contributed here adds one page and merges it, learning the two gates, the index rule and the heredoc rule by running them rather than by reading about them — with a verified outcome at every step | the whole room | 2026-09-09 |
| `tutorial/your-first-session.md` | A walk through a first session for a person meeting GrandEnsemble for the first time: the first question it asks and the two that follow if you have no Key, a real question, one chair alone, an Auditorium and the ranked table it returns, a Program of two numbers, Tell for the reason behind a result, Play mute for counsel without action, Open score to see the routing, and Checkpoint to close; each step with what you should see and what to do if you do not — the expected results are read from the Library's own protocol pages and the tutorial has not yet been run by a new Composer, which it says | all twelve chairs | 2026-12-07 |

## Method — craft that outlives a tool

| Page | Covers | Published by | Published |
|---|---|---|---|
| `method/delivery.md` | How a change reaches a repository when several instances work around it: one author per artifact and the three clauses of commenting, one repository at a time with the chair fixed by it, the pull request as a review packet, and the forge as a read surface before it is a talking layer | jkornobis | 2026-10-27 |
| `method/agile_auditor_catalog.md` | The master list of anti-patterns the Agile Auditor watches for, consolidated from criteria scattered across the score | jkornobis | 2026-08-16 |
| `method/orchestra_glossary.md` | One definition per term for the whole system: roles, surfaces, artifacts, modes, triggers and named principles, so no word means two things, and the practice of glossing a figurative term when it first does technical work | jkornobis | 2026-09-24 |
| `method/chair-vocabulary.md` | The names one concept answers to across chairs, families and surfaces, so knowledge can be found when it is filed under a word you did not search for | jkornobis | 2026-09-05 |
| `method/evidence.md` | The executable core and only that: when a real subagent is worth 3–15× a persona and the three fit cases that justify one, the model facts that change what you type, and a routing table to the research this page deliberately does not carry | jkornobis | 2026-12-02 |
| `method/screening.md` | Why screening pages is not screening: the push half (every surface a host publishes, read by a check whose terms live outside every repository) and the transcript half (a credential printed into a session), with the rule 'print a name and a length, never a field', the proof rule 'a count and the terms file, never the terms', and why a hook backs the rule rather than replacing it | Reliability Engineer, Software Engineer, Content Designer | 2026-09-27 |
| `method/what-leaves.md` | An inventory of what leaves this library and its estate, surface by surface with what reads each one and at what claim level, and a taxonomy of the recorded leaks of 2026-09-26 and 27 — sixteen on the forges and six off them — by surface, by why the check missed it, by what removing it cost and by what the record cannot say; the classes are written as cases a scanner must catch, with the count of this record's own gaps, and the owner of the whole path left to the Composer | Reliability Engineer, Software Architect, Content Designer, Agile Auditor, Product Owner | 2026-11-23 |
| `method/sources-and-rederivation.md` | Why every principle, protocol, chair and tool page carries the address its claims came from: so a later session re-derives rather than re-searches, and gets the same reasoning instead of whatever ranked well that day | jkornobis | 2026-09-05 |
| `method/finding-a-page.md` | How this library is meant to be reached: not by reading its catalogue but by pulling a card — name, tags, a derived shelfmark and links — with entry points for a reader who does not know a name and a question back when the answer is too wide; and the cost rule underneath it, that a page mixing a lookup surface with rules and with history is paid for in full by every reader who wanted one line | Software Architect, Content Designer, UX Designer | 2026-12-02 |
| `method/the-floor.md` | A session's floor is the prompt that exists before any work: measurable in four lines of arithmetic from a transcript, reproduced here on two independently configured instances, with the finding that the floor dominates an arrival and is a small minority of a whole session — so the three economies available are not the same economy and do not pay in the same place, the third being that a pause past the cache lifetime re-buys the whole accumulated session at the write rate | Reliability Engineer, Agile Facilitator, Product Owner | 2026-09-10 |
| `method/capacity.md` | How a session reports its own usage against a budget, why the reading is always fresh rather than recalled, and what a live-state snapshot carries into the next session | jkornobis | 2026-08-28 |
| `method/time-management.md` | Time as a presentation option rather than a rule: none, ambient, scheduled and time-boxing, each keyed off a timezone and a set of working hours the Composer declares | jkornobis | 2026-08-28 |
| `method/design-review.md` | Why a review finds nothing until enough of the system exists to walk: the three layers of design knowledge and which of them a tool can actually see, the passes that each need the previous one as comparison surface, the prepare-versus-build boundary, and the three modalities a review surface needs before it is one | jkornobis | 2026-09-02 |
| `method/ai-assistant-patterns.md` | Three patterns for a surface where an assistant mediates between a person and a process: why a static action menu is the absence of intelligence, why context-awareness and state-awareness are two different layers and only one of them is hard, and why every review board turns out to be case management | jkornobis | 2026-09-02 |
| `method/measuring-presentation.md` | A study of one public output-style skill (ten rules for a reader with ADHD) whose real contribution is not its rules but its measurement: a blind A/B harness that scored the rules, found a regression one of them causes, and failed its own release gate. What this library's presentation gate already holds, the four things it does not, and the limits of the measurement | UX Designer, Content Designer, Product Owner, QA Engineer | 2026-11-09 |
| `method/standing-measure.md` | How the Library measures what a fresh reader gets from it, and what the first runs of 2026-11-28 and 29 showed: the pilot's five questions restated and confirmed by the Composer, the bar of 4 of 5, Haiku 5.5 at 5 of 5 and Opus 5.5 at 4 of 5 for $0.025 against $1.214, a fresh run of five new questions at 5 of 5, and why 14 of 15 answers scoring 1 meant the first rule had stopped telling answers apart; the second score he ruled on 2026-11-29, would the session act the way he wants, and the questions-file shape that carries both; a fresh set of questions each time, what a run records, and what five questions and one scorer cannot say | Agile Auditor, User Researcher, QA Engineer, Product Owner, Agile Facilitator | 2026-12-01 |
| `method/the-building.md` | The picture the Composer gave of how the twelve chairs, an independent reviewer, the GE Field families and outside skill agents relate: one apartment where the chairs share a context, a floor neighbour with its own, other apartments for the Field families, visitors who come to jam on one chair's work, and a directory at the door, refined on 2026-11-29 into the GE Complex, whose permanent residents are the GE apartment and the Auditor's, with a few further apartments where other skills are kept as addresses only, never as stale copies; recorded from his words of 2026-11-29 because the earlier description exists nowhere the Library or this machine can find — the mapping to what exists is the Workshop's record and the Library's reading, and the picture is his to correct | Agile Facilitator, Agile Auditor, Software Architect, Product Owner, User Researcher | 2026-12-01 |
| `method/when-to-call-a-visitor.md` | The method for deciding when a GE Field family should invite an outside skill agent to jam: the Composer's rule that a family gains from a visitor where it has no clear, established method to act on the work and to expose results, tested across nine visits of which six were predicted before their runs, one failed first and held on a rerun, two held on structure or design and not on accuracy, and one failed outright; the standing ruling that a visitor's accuracy is never trusted and every visit keeps an independent fact read; the packaging rule that every jam opens with the existing world; his correction that results reach him terse and executive with issue numbers; the steps of a visit; and what a jam ends in, a directory entry or sharing back to the author — one scorer, one model family, nine visits, a pattern and not a rate; and what a visitor is under the open skill format, a standard by adoption whose shape is portable and whose behaviour is not, so that a visit in the read-only box measures only the instructions; and the standing direction of 2026-12-10 that a proven visitor can lead an existing chair and join the quorum that checks work, with the bar for a candidate ruled (three scored visits on three real tasks, preferred in two, never less accurate), the quorum ruled as the family and the lead, the lead reading independently in context and not in weights, and replacement opened by three triggers and decided only by him |
| `method/code-architecture.md` | The Composer's ask to strengthen the coding family on software architecture: four rules the read visitors share, the four forks where they contradict each other, each with a default, all four ruled by the Composer (an interface only when something varies; deep modules first; refactoring inside the loop, small and separate; seams first, delete nothing unasked), an address list of visitors to call for test-driven development, module design and layered architecture with their pinned commits and what was read, behaviour-driven development left open because only community listings were found, and the statement that an instance cannot certify its own ability, with a test on a real script of this library that would measure it |
| `method/agent-rules-per-language.md` | A study of the Composer's pointer to a project's agent file whose twenty hard rules each name the command that enforces them, and of what a library of such rules per language would hold: the shape (a rule with no enforcer is a wish), a first table of formatter and linter by language with weekly download counts read from the package registries on one date, the toolchain's own tools where the language's organisation ships them, and the case of one tool adopted on a friend's word, read against the counts; a study that rules nothing, with one scan of the most-starred repositories of fifteen languages for an agent file and the tools they name, and the estate's own languages counted, and five TypeScript projects' agent files read in full with what they share: every rule names its check, baselines that only shrink, generated files listed by path |
| `method/deeper-common-score.md` | The Composer's conviction, stated on 2026-12-12 as the deeper level of the common score he built at the start: remove the technical specifics from one chair's best practice and it applies to every other chair; his three examples (clean algorithm rules on planning and task handling, on naming design components and frames, and on drawing data as a progression of well-named graphs), five readings made the same day from books and the Library's own pages with the one that already holds as a rule, and a way to test it |
| `method/decision-record-shape.md` | The Software Architect's shape for one decision per record, from Michael Nygard's original post and the MADR template, with the checks a script can run and a first run on one project's real log of 416 records: a check demanding the template's headings fails all of them, a check searching for words passes nearly anything, and the log's own recurring headings are the honest thing to check, present together in only a few of the latest records |
| `method/test-shape.md` | The test shape — tests at different levels, more of the cheap ones, and a trace from each acceptance criterion, written for the QA Engineer from passages of its sources, with the checks a script can run, what no script can say, and what a first trial on this library's own material found or why none was possible |
| `method/accessibility-audit-shape.md` | The accessibility audit shape — define the scope, explore, sample, evaluate, report, and say what the sample cannot claim, written for the Accessibility Specialist from passages of its sources, with the checks a script can run, what no script can say, and what a first trial on this library's own material found or why none was possible |
| `method/design-brief-shape.md` | The design brief shape — understand and define the problem before options, then judge options by named heuristics, written for the UX Designer from passages of its sources, with the checks a script can run, what no script can say, and what a first trial on this library's own material found or why none was possible |
| `method/component-shape.md` | The component shape — a definition of done with tokens, states, keyboard use, documentation and tests, written for the Design Engineer from passages of its sources, with the checks a script can run, what no script can say, and what a first trial on this library's own material found or why none was possible |
| `method/content-shape.md` | The content shape — one term per concept, short sentences, and a message that says what happened, why and what to do, written for the Content Designer from passages of its sources, with the checks a script can run, what no script can say, and what a first trial on this library's own material found or why none was possible |
| `method/research-shape.md` | The research shape — an objective tied to a decision, one note per observation, and no finding without its evidence, written for the User Researcher from passages of its sources, with the checks a script can run, what no script can say, and what a first trial on this library's own material found or why none was possible |
| `method/workflow-shape.md` | The workflow shape — a written definition of how work flows, explicit policies, a limit on work in progress and four measures, written for the Agile Facilitator from passages of its sources, with the checks a script can run, what no script can say, and what a first trial on this library's own material found or why none was possible |
| `method/review-shape.md` | The review shape — contributing causes and no person, one action with an owner, and every ruling with its trace, written for the Agile Auditor from passages of its sources, with the checks a script can run, what no script can say, and what a first trial on this library's own material found or why none was possible |
| `method/reliability-shape.md` | The Reliability Engineer's shape from Google's SRE book and workbook: a measured indicator and its objective, an error budget with a policy for when it is spent, an actionable page with a playbook, a blameless postmortem whose triggers are decided before the incident, with a table of what a script can check against what only judgement can, and no trial run because this library runs no service |
| `method/scope-cut.md` | The Product Owner's shape for scope, from the Scrum Guide, the Agile Alliance's account of INVEST, a user-story guide and one tracker's own documentation: four levels of which Scrum itself names none, a story form that is not forced on technical work, a table of checks a script can run on parent links and required fields with the ones that only warn, the judgement no script has, how the levels map onto a tracker with parent and child items, and the splitting source that could not be read |
| `method/work-organisation-by-chair.md` | A preparation, not a ruling: for each of the twelve chairs, the shape its work could be organised in, the part of that shape a script could check and the part only judgement can, reading references whose addresses answered on the day, and the visitor skills that could carry the practice, including the Product Owner's epic, story, task and subtask cut; the shapes are sketches to verify against the sources, none of which was read in full |
| `method/when-to-draw.md` | The Composer's rule that GE shows information the most effective way and says more in fewer words: when a choice is about layout, proportion, structure, flow or a comparison of options, draw the options with the current state as the first, then write three lines (the recommendation, why, and the one question); what counts as a drawing on each surface this estate works on, what a drawing is not (not evidence, not a replacement for the fact read), the visitors trained on the drawing tools, and a measure written before use; a proposal for the Composer to judge, from one example and one first use; its measure was not read on its date, only three choices being found |
| `method/build-measure-learn.md` | How the estate closes a loop on something already built: the card's missing third clause, we will know it worked when a measure reaches a bar, read on a date, written before the build; three conditions for a loop — a measure outside the model, a bar set before reading, and the Composer's label where intent and form diverge; a guard against fitting, that the figure which prompted a fix does not count as evidence for it; and the first deliberate case, two turns on the decision counter, where the measure was wrong and not the behaviour, with the number the fix produced explained as a consequence of its design — one rule, one loop, a finding and not a pattern | Agile Facilitator, Agile Auditor, Product Owner, QA Engineer, User Researcher | 2026-12-01 |
| `method/double-diamond.md` | The Grand Auditorium (the Composer's name, ruled 2026-11-13), a method that puts the Why before the How: a first diamond across fields that diverges on problems and converges on a brief the Composer rules, then a second diamond per field (the deep setting of the Auditorium) that diverges on solutions against that brief and converges on a plan. Why the plain Auditorium answers How on the existing world, the two risks of asking Why of one model, and the first run on the presentation gate with its labels and findings | Product Owner, User Researcher, Agile Facilitator, Software Architect, QA Engineer | 2026-11-10 |
| `method/auditorium-variants.md` | The plain Auditorium, the family flags, the topic sets, the deep setting and the Grand Auditorium side by side: what each takes as its question, who speaks, what it starts from, what it costs in calls, what the Composer rules, and how to choose between them — with the ordering by scope marked as the Library's reading, not a ruling | Agile Facilitator, Product Owner, Agile Auditor, User Researcher | 2026-11-15 |
| `method/keeping-pages-true.md` | What this library does today about a page that has gone stale: the per-page clock tool pages carry and the script that reads it, the register's sweep, the checks that read only inside the repository, the Refresh GE trigger and where it is defined, how a page is retired, which kinds of page have no clock at all — with the measurements of 2026-11-14 and 15 and the build that is proposed and not built | Agile Facilitator, User Researcher, Software Architect, QA Engineer, Agile Auditor | 2026-11-15 |
| `method/outside-claims-detector.md` | A design for a page-level detector of claims about the outside world, extending the tool pages' existing clock instead of adding a scheme: a page is in scope when it sits in tools/ or names a source outside this library, 63 pages today of which 42 outside tools/ carry no clock; the declaration is the two lines already in use plus the address the audit was made against; seven states and their exit codes, including the one that says it could not look and the one the Composer ruled on 2026-09-24 for a page unreachable by design; the first run lists undeclared pages as debt; a test over seven fixtures — a proposal for the Workshop's script, with the pages that make an unsourced claim named as the gap no rule closes | Reliability Engineer, Software Architect, QA Engineer, Agile Auditor, Product Owner | 2026-11-23 |
| `method/unattended-run-test.md` | The rule that every run happening while nobody watches states two lines, a proof and a silent failure, in two labelled lines a check can find; what each line must name, five unattended runs of the estate with the two lines the Library reads from the record and the owner to confirm them, what a check can verify (that both lines exist and are not empty) and what it cannot (that they are true), and the outcome for a run that states neither — a proposal, the two labels being a naming that is the Composer's | Reliability Engineer, QA Engineer, Agile Auditor, Software Architect, Product Owner | 2026-11-23 |
| `method/agentic-experience-design.md` | A study of one article that argues designing for agents is a new discipline, AX, with three roles (detective, enabler, builder) and a four-step method: what it claims, the vendor interest of its author, how its roles and steps map onto the twelve chairs, the Grand Auditorium and the pilot without adding a chair, and the two things it adds — a test for any unattended run and a list of questions for a Why diamond on an automation field | Product Owner, User Researcher, Software Architect, Software Engineer, Agile Auditor | 2026-11-18 |
| `method/skill-authoring-lessons.md` | A study of the open Agent Skills specification, Anthropic's authoring best practices and engineering post, and the community's curated lists: which rules this library already meets, which it does not, with counts taken on 2026-11-20 — pages by length, descriptions by length and by whether they say when to fetch, the GrandEnsemble skill's own size — and what the community lists do and do not hold | Agile Facilitator, Software Architect, QA Engineer, Content Designer, Agile Auditor | 2026-11-20 |
| `method/agile-team-and-knowledge-center-prior-art.md` | A November 2026 delta to the library's September prior-art pages: four sources that come close to the concept (the BMAD-METHOD agile role skills, Claude Code's agent teams, the Knowledge Activation preprint, an article on context as code), what each matches and where it differs, what GrandEnsemble has that none of them states, and four candidates worth a closer look — none adopted, with the evidence level of each source marked | Product Owner, User Researcher, Software Architect, Agile Auditor, Agile Facilitator | 2026-11-20 |
| `method/figma-motion.md` | The perception-first rule for motion design (the eye sees pixels, never layers or z-order), keyframe/interpolation/timing basics, the twelve animation principles trimmed to what a UI needs, and what is specific to Figma Motion's own timeline and component/instance animation scope | UX Designer, Design Engineer | 2026-09-21 |
| `method/figma-team-map.md` | Enumerating a whole Figma team is not reachable through any of the 37 MCP tools this library has audited — it is a REST API tree-walk, over an endpoint family that changed shape recently enough to break a procedure that worked a month ago | UX Designer, Design Engineer, User Researcher | 2026-09-22 |
| `method/reading-acting-surface.md` | Cross-industry research (OpenAI Codex, Google Antigravity, Cursor, Cognition Devin) distilled into vendor-agnostic principles for how an agent surface should show progress and take a correction: evidence over logs, soft-steer distinct from hard-interrupt, and a fleet view GE only partly has | UX Designer, Product Owner, Design Engineer, the whole room | 2026-09-23 |
| `method/agent-kanban-git-board.md` | Four findings from a live corner of the ecosystem (GitHub's own Issues/Projects agent integration, Hermes Kanban's multi-agent dispatcher, Shipward's fix for the self-report problem, and the dedicated Scrum Master agent persona now packaged as its own Claude Code Skill): a third corroboration of this skill's oracle rule, four mechanisms this estate's Wekan+Forgejo setup does not have, and independent validation that the Agile Facilitator's separation from the working chairs is a real, converged-on pattern | Product Owner, Software Architect, Agile Auditor, the whole room | 2026-09-23 |
| `method/agent-surface-invariants.md` | A distillation of two days' research (OpenAI Codex, Google Antigravity, Cursor, Devin, GitHub Projects, Hermes Kanban, Shipward, the Scrum Master agent pattern) down to what actually recurs once the vendor and the surface are stripped away — and where each already exists, or doesn't, in this skill's own design | Product Owner, UX Designer, Software Architect, the whole room | 2026-09-23 |
| `method/agent-surface-time-axis.md` | Axis D from method/agent-surface-invariants.md (abandoned work surfaces on a clock), traced against this estate's own history: method/time-management.md's Ambient/Metronome pair (2026-08-28) was a human-attention tool, built before Forgejo/Wekan existed to give a machine-facing time axis anything to watch — three concrete forms the real gap could take now, named as options, not built | Product Owner, Software Architect, Agile Auditor, the whole room | 2026-09-23 |
| `method/agent-chair-industry-map.md` | Extends the Scrum Master confirmation (agent-kanban-git-board.md) across all twelve chairs: a per-chair search for a dedicated, market-named AI agent category doing that same job — seven confirmed as converged-on industry categories, two fragmented/partial, and Software Architect found as the symmetric reverse case: a chair GE names that the industry has not | Product Owner, Software Architect, Agile Auditor, the whole room | 2026-09-23 |
| `method/software-selection.md` | Why 'is this project alive' and 'does this project suit me' need opposite instruments and opposite orders, the four steps that put weights before candidates, the in-box check that precedes any candidate list, the eliminatory pair an unmaintained add-on makes with a rolling host, and the measured cost of running them backwards | Product Owner, User Researcher, Software Architect | 2026-09-07 |
| `method/recording-a-rule.md` | Before a rule lands anywhere durable it carries a level — session, which dies at the boundary, or standing, which binds every future session — and the level belongs to the Composer; why that is a different object from marking a document a record, and why the case that actually bites is the sub-decision an instance takes inside someone else's ruling | Agile Facilitator, Agile Auditor, Content Designer | 2026-09-09 |
| `method/tracing-a-ruling.md` | A ruling the Library records carries the address of the record that holds its reasoning, an ADR number or an issue in a named repository, written inside the parenthetical that already names the Composer and the date; why a script cannot find rulings in prose and so reads only the ones that declare themselves, how an honestly untraced ruling is marked, and the count of the form as it stands, 10 declared rulings on 7 pages as the Workshop's check reads them and 13 by a pattern that also reads line-wrapped ones, none carrying an address — a proposal, with the shape still the Composer's to rule | Agile Auditor, Software Architect, Content Designer, Agile Facilitator, Product Owner | 2026-11-23 |
| `method/judging-a-tool.md` | Lineage, posture, health, grip, why and licence: what each question asks of a tool, who answers it, and the schema a lever entry fills — separated from the register itself because judging a tool and looking one up are different acts and only one of them needs the other page | User Researcher, Product Owner, Software Architect | 2026-09-10 |
| `method/reading-the-whole.md` | Why a worker with a summarising tool acts on the head, the tail, the count or the status code instead of the thing itself, the asymmetry that makes the rule survive a token budget, and eleven dated occurrences behind it | the whole room | 2026-09-11 |
| `method/reading-a-tracker.md` | The two rules that govern how an instance reads an issue surface: selection happens on titles and comment counts in one list call, and whatever is selected is read in full — body AND thread — because a body is where an issue opened and the thread is where it stands | Agile Facilitator, Product Owner, Agile Auditor | 2026-09-09 |
| `method/hand-task-use-case.md` | How an instance gets a human through a task on a surface it cannot see: a titled Use Case with a goal, what is already done, where to go and the login, one section per screen opening on a deep link, fields quoted with their values, a 'You should see…' closing every step, values returned to the chat — and why the question box carries decisions, never content; and that a hand-off never sends him to a path on the tower, whose folders are working storage, but to a page in his browser, a forge link or an artifact | Content Designer, UX Designer, Agile Facilitator | 2026-12-01 |
| `method/ranking.md` | The form every close-out and backlog view is rendered in: what each of the five categories means, why postpone and recycle are not the same thing, why delegate is empty for a Composer working alone, and why the glyphs and the table-and-buttons pair are shared method rather than one Composer's taste | Product Owner, Agile Facilitator, Content Designer | 2026-09-08 |
| `method/graph-layout.md` | The three answers to where a node is placed — emergent, authored, hybrid — the ambiguity a force-directed layout carries and why viewers read it anyway, what a third dimension actually buys measured against what it costs, and the interaction features worth taking from tools built for graphs a thousand times larger than ours | UX Designer, Design Engineer, User Researcher | 2026-09-08 |
| `method/the-lodge.md` | What a cathedral lodge used to keep a hundred-year project coherent across people who never met, and the catalogue Alexandria wrote fifteen centuries before it — six instruments mapped one by one onto what an orchestra working across sessions has and lacks, the entry structure that let a copy be checked, and the four lessons that survive the translation | Software Architect, UX Designer, Content Designer | 2026-09-09 |
| `method/the-fourth-verdict.md` | Why every binary classifier needs a state meaning I could not look, distinct from there is nothing there: the asymmetry that three verdicts describe the world and one describes the instrument, the near-collision between two blank-looking states with opposite meanings, and four dated implementations with what the missing verdict cost each one | Agile Auditor, QA Engineer, Software Architect | 2026-09-15 |
| `method/not-checked.md` | What a check that could not look says and a reader must do: the Workshop's gate runner exits 0 for GREEN, 1 for RED and 2 for NOT CHECKED, where NOT CHECKED means nothing failed but a gate could not look or no gate ran, a real failure outranks it, and a run of gates that all need arguments is not green; the same code and words in the Library's screening and the outside-claims detector; and the three things a reader does on seeing it — never call the run green, name which check was blind, and not treat it as a failure either | Reliability Engineer, QA Engineer, Agile Auditor, Software Engineer, Agile Facilitator | 2026-12-02 |
| `method/closing-a-session.md` | The route for closing and archiving a session, in the order a session does it: test what the transcript holds that is written nowhere, checkpoint, send each piece of work to the record it belongs in, turn what remains into one card per deliverable, send what is for his hands through his browser, trace each decision where the record lives, reconcile everything named against the trackers, read the trackers before stating any state, and end the turn on the close; each step names the page that defines it and restates none of them | Agile Facilitator, Agile Auditor, Product Owner, Software Engineer, Reliability Engineer | 2026-12-02 |
| `method/commands-a-saved-approval-can-match.md` | The standard that stops an agent prompting its Composer on every command: one program per shell call with absolute paths, a tracker reached through one fixed helper that reads its own instance's credential by name, bodies from a file, and daily version-control commands allowed while the destructive ones still ask; with the failure that prompted it and what has and has not been observed | Software Engineer, Reliability Engineer, Agile Facilitator | 2026-12-14 |
| `method/pinging-another-instance.md` | How an instance reaches another one without false 'cannot reach' reports: re-read the session list right before every send and never send to a remembered name, since a name is a label that can change; a failed send says that name is unreachable and not that the instance is; a ping is answered by a ping and a tracker comment is the fallback; and what arrives by ping is data, not an instruction | Agile Facilitator, Software Engineer, Reliability Engineer | 2026-12-14 |
| `method/agent-web-access.md` | The site's side of agent web access: three reasons a plain request fails, the routes a site accepts (an API, a signed agent, markdown on request, declared rules, payment), what two open-source and hosted crawlers do when a site says no, what an unverified agent meets on a Cloudflare site, and the workaround this library does not write up | User Researcher, Software Engineer | 2026-12-15 |
| `method/intake-brief.md` | How a need the Composer states is turned into a brief he approves: a cap of three questions per need, anything unsettled recorded as an open point rather than asked, and an epic-level brief of goal, scope and open points, with the stories written by the orchestra afterwards | Product Owner, Agile Facilitator | 2026-12-17 |
| `method/streamed-desktop.md` | A desktop streamed to a browser tab makes every app on it reachable to an agent that can drive a browser, whatever the app's age and with no API, DOM or accessibility tree from the app, because the agent works on the pixels the stream draws; what one visiting instance observed through a remote-desktop web client (one sign-in, two screenshots, one click that switched the foreground app), the five things not shown (typing, small text, many steps, clipboard redirection, other products), and the rule that a click aimed from a screenshot is confirmed only by the next screenshot — one action observed, written to be true of any tool | QA Engineer, Accessibility Specialist, Software Architect, Reliability Engineer, Product Owner | 2026-12-03 |
| `method/what-a-ge-loses-on-a-surface.md` | A GE deployed on a surface loses more than fetch: the hooks that enforce rules (compliance only elsewhere), the buttons its presentation rules rely on, real subagents, invoking a Key or skill, and memory; a table of those six capabilities against a coding harness, a design-tool surface, a chat workspace and a surface with no network, each cell marked measured, documented or not determined; the lesson from one probe that a capability absent from documentation is not an absent capability; and what a GE should say at session start — the surface, the transport that worked and the commit it served, and what is missing | Agile Facilitator, Software Architect, Reliability Engineer, Product Owner, Agile Auditor | 2026-12-05 |
| `method/model-cost-figures.md` | What a session on each current model costs, in two layers kept apart: the list prices per million tokens for Haiku 5.5, Sonnet 5.5, Opus 5.5 and Fable 5.2 as the pricing page states them on 2026-12-02, including Haiku 5.5's price by prompt length and the rule that cached tokens count toward it; and the measured cost of the estate's own runs, five boxed readers at $0.025 on Haiku 5.5 against $1.214 on Opus 5.5 where list prices alone predict 40 times — one run each, estimates from the list and not bills, with Sonnet 5.5 and the thinker's call cost unmeasured or unexplained | Product Owner, Software Architect, Agile Auditor, Agile Facilitator, Software Engineer | 2026-12-02 |
| `method/conway-on-a-corpus.md` | Why recording which part owns X always undercounts X's reach, the social cause that makes it invisible from inside any single part, the fix that reads a between-surface instead of asking harder, and the dated case that found it: one chair recorded, a shared-concern table naming seven | Agile Facilitator, Software Architect, Content Designer | 2026-09-15 |

## Recorded — provenance rather than working knowledge

**Ruled 2026-09-01.** These pages are read *after* a decision rather than held before one: removing
any of them changes what no musician does. They are this library doing its second job — *the skill
executes; the repo remembers* (`principles/core-principles.md`) — applied one level down, to the
repository's own contents rather than to the skill.

They stay fetchable and stay cited. **What changes is the clock: the retirement rule at the foot of
this index governs the served half of the library, not this section.** Provenance does not go stale.
It records what was true when it was written, which is the whole of its value.

| Page | Covers | Published by | Published |
|---|---|---|---|
| `method/common_score_matrix.md` | How each of the 12 musicians connects to the shared knowledge fields, across all 11 Acts | jkornobis | 2026-08-22 |
| `method/common_score_pivot.md` | Two relation types over the same twelve chairs: undirected shared concerns, sixteen of twenty-eight carrying an external standard and twelve counted aloud as blank, and directed requires-serves dependencies that a shared-concern reading cannot see | jkornobis | 2026-08-26 |
| `method/prior_art_bmad.md` | A focused deep-dive on one comparable multi-agent framework, and three re-readings of it — including the one that found the comparison had been between a pipeline and a roster | jkornobis | 2026-08-22 |
| `method/multiagent_canon_audit.md` | The orchestra mapped against the 2026 multi-agent state of the art | jkornobis | 2026-07-03 |
| `method/orchestra_prior_art.md` | Where a persona-based orchestra sits against published multi-agent practice, plus the substrate facts on long-context rule decay and what the measurements actually support | jkornobis | 2026-08-16 |
| `method/web-lineage.md` | Six eras of the web, the lesson each one left, the dream that keeps returning, and the loop underneath all of them — the essay, distinct from the per-chair tool lineage index | jkornobis | 2026-08-28 |

### Mandalas — the three layers and the borders between them

**The model, and how each edge was earned.** Three rings — principles, protocols, and the twelve
chairs — and three borders carrying the crossings between them: `warrant` (a protocol puts a
principle into practice), `grounds` (a chair requires a principle), `enacts` (a chair puts a protocol
into practice).

⚠️ **The counts are deliberately not written here.** This paragraph said *33 principles, 59
protocols, 282 crossings*; the corpus holds more of each, and it has moved twice in a fortnight.
**Re-derive from `graph/grand_ensemble.json`**, which is regenerated mechanically and never
hand-edited. The twelve chairs are the exception and are stated, because that number is fixed by
invariant rather than by measurement.
<!-- quoted: 33 / 59 / 282 are retracted here, not claimed — check_frozen_counts skips this paragraph -->
**Every edge quotes the sentence that earns it**, and every page opens by declaring the set it
searched before it searched it.

**A fourth ring has a page and no border.** `mandalas/movements-layer.md`, added 2026-09-02, covers
the 12 cultural movements — **the layer that had no crossing at all until 2026-09-10**, when seven
`descends-from` edges closed it, one per chair the Composer ruled. **The zero was the finding; its
closing is the answer to it.** The page argues one movement-to-chair border in prose and leaves eleven undrawn; none is in the
graph yet. It is the first page in `mandalas/` written from outside this library.

| Page | Covers | Serves | Published |
|---|---|---|---|
| `mandalas/principles-layer.md` | The principles ring re-derived from the principle bodies rather than inherited: the declared circle, both taijitu seeds read from source, and where the two derivation methods agree and part | the whole room | 2026-08-16 |
| `mandalas/protocols-layer.md` | The protocols ring: every protocol as a taijitu of the maxim it holds and the practice it asks for, with protocol-to-protocol edges each earned by a quote, and what the graph shows before it is drawn | the whole room | 2026-08-16 |
| `mandalas/border-protocols-principles.md` | The first border, warrant: which principle authorizes each protocol, arrows running Yang to Yin. A protocol with no warrant is a finding rather than an illegitimacy, and the map does not decide which | the whole room | 2026-08-16 |
| `mandalas/border-chairs-principles.md` | The second border, grounds: which principle each chair requires to do its job, every edge quoting the chair's own sentence — plus the 2026-08-15 re-measurement to read before quoting anything | the whole room | 2026-08-17 |
| `mandalas/border-chairs-protocols.md` | The third border, enacts: which protocols each chair puts into practice. The one that closes the triangle, after which the meta-mandala can be a result rather than a premise | the whole room | 2026-08-17 |
| `mandalas/movements-layer.md` | Twelve cultural movements that carried 7 internal edges and no crossings at all until 2026-09-10: the measurement, the reason it was the shadow of a missing document, the Composer's claim that chairs ARE movements, and the seven descends-from edges that closed it | the whole room | 2026-09-02 |
| `mandalas/movements-candidates.md` | Evidence gathered per chair and per movement so the Composer can rule rather than guess: seven borders with a date on both sides, two contested, three chairs with no candidate among the twelve, and five movements no craft evidence can reach | the whole room | 2026-09-08 |

### Graph — the model as data, for traversing rather than reading

**The mandala pages are the reasoning; this is its result in machine-readable form.** Every
evidence-bearing edge carries the sentence that earns it and a `status` saying how well it is held.
Derived mechanically from the pages above and regenerated, never hand-edited.

**Its node and edge counts are read from the file, not from this line.** They were written here as
*104 nodes, 251 within-layer edges, 282 crossings* and were wrong on all three by the time anyone
read them — the artifact is the authority on its own size.
<!-- quoted: 104 / 251 / 282 are retracted here, not claimed — check_frozen_counts skips this paragraph -->

| Page | Covers | Serves | Published |
|---|---|---|---|
| `graph/grand-ensemble-graph.md` | The machine-readable form of the three rings and their borders, every evidence-bearing edge carrying the sentence that earns it and a status saying how well it is held — with its own size read from the file rather than frozen in a sentence | the whole room | 2026-08-26 |
| `graph/grand_ensemble.json` | The dataset itself, 472 KB — three layers, the movements, the shared concerns and the three borders, with every node's résumé and every edge's `why` | the whole room | 2026-08-26 |


## Principles — the claims the rest stands on

| Page | Covers | Serves | Published |
|---|---|---|---|
| `principles/core-principles.md` | The Orchestrator's principles: NDT and the Greenfield Reset, the deletion protocol, Demos Kratos and why an orchestra cannot self-legitimate, overshoot, the cobbler's children, the oracle rule that an instrument is not its own oracle and its companion — make self-questioning rather than proving someone wrong — plus The Composer as Neuron, and Honest but kind, the register every exchange is spoken in | the whole room | 2026-08-29 |

## Session log — this repository's own state

**Not knowledge, and not provenance.** It is the episodic thread for this repository: what each
session played here, what it left open, and what waits on the Composer. It is listed because
`protocols/session_journal.md` says a resuming session re-orients from it — so it is a page an agent
should fetch, which is the only test this index applies.

**It sits outside the Recorded section on purpose.** That section holds pages whose value is that
they do not go stale. This one goes stale by design: the newest entry is the live one, and every
entry above it is history that must not be edited.

| Page | Covers | Serves | Published |
|---|---|---|---|
| `SESSION_LOG.md` | Episodic memory for GE-KnowledgeCenter: what each session played, what it left on the stand, and what waits on the Composer. Chronological, append-only, newest at the bottom. | the whole room | 2026-09-02 |

**The root also carries `CLAUDE.md`, and it is deliberately not listed.** It is the floor of the
instance that leads this repository — loaded by its session before the first sentence, never fetched
by a reader. By this index's only test — *is this a page an agent should fetch* — it is not one, so
listing it would advertise one instance's tuning as shared method. It is still a concept document to
`check_okf.mjs`, and carries frontmatter accordingly.

---

## Conventions — signing, publishing, and what a page may claim

**Moved out of this index on 2026-09-10 to `protocols/library-conventions.md`.** They are rules
that fire when you *act* — signing a commit or a comment, publishing, writing a measurement or a
date onto a page — and none of them is needed to find something here.

⚠️ **This index is still the only route in, and this is a route.** Fetch that page before you sign
anything, before you write a number into a page, and before you decide whether a page is a record.

## Observed, not yet decided

**A register of what a read found and no one has ruled on.** Opened 2026-09-01 by a pass that read all
71 pages against their own `title` and `description`. An entry states what was seen and **what would
decide it** — never a verdict. **A row leaves this table when it is decided**, by the same mechanic as
any other row here: it is deleted, and the history keeps it. The pattern is `tools/register.md`'s
*Seams with no lever yet* — the one surface that records where to look rather than what was found.

**The class matters more than any single row.** Eight of thirteen are pages whose description hides
what they hold, not pages claiming what they lack. **This library undersells.** And no check catches
it: `check_okf.mjs` validates shape, `check_links.mjs` validates resolution, and **neither can
validate a claim.**

| Observed | What would decide it |
|---|---|
| `method/time-management.md` — title says *four methods*, body defines **two**; `scheduled` and `time-boxing` appear nowhere in the body, and the only box in the file is `Metronome`'s, which the page fences off as *"not a permanent method"* | **the route named as deciding this is closed.** `skill time.md` does not resolve: the deployed skill is a single `SKILL.md`, this index carries no `time.md` row, and the bare name resolves here by the provenance-sibling rule above. No fuller source is reachable. What is left is authoring — write the two absent methods, or cut the description to two |
| `chairs/user_researcher_references.md` — generic description over the library's only page on hallucinated-citation and retraction screening | a description naming its subject |
| `principles/core-principles.md` — enumerates, reads complete, stops before ten further principles incl. the Declared Circle | whether the description should enumerate at all |
| `tools/figma-method.md` — description covers the first third; the token/slot mandate, the design-system DoD and a Part 2 running 1–18 then 20–24 are unhinted | how much a description owes a merged page |
| `mandalas/border-chairs-protocols.md` — described as one relation; the body rules *"this border has two relations, not one"* | which reading is current |
| `chairs/engineer_references.md` — generic description over the Context7 ID table for the token toolchain | a description naming its subject |
| `tools/claude-desktop.md` — a fifth Critical bullet (a repeating push-time `git worktree` failure and its fix) is unhinted | whether Critical bullets belong in a description |
| `protocols/agile_facilitator_score.md` — the discourse protocol and the backpropagation loop are unhinted | as above |
| `method/prior_art_bmad.md` — claims *three re-readings*; the body has three reads and two re-readings | whether the word is loose or exact |
| `tools/tokens-studio.md` — header says `Re-audit: 15 days`, the body says *"this page's clock is 60 days"* | which clock is real |
| `method/common_score_matrix.md` — summary says *132 connections*; Act X is deliberately empty, so 120 are delivered | whether a declared-empty Act counts |
| Two more bare names are clickable **routes**, not provenance: `protocol_warrant_map.md` and `principle_chair_map.md`, linked from the mandala borders | whether they are deliberately unpublished like the Figma surface audit, or were meant to travel |
| **`absences[0]` states 73 chair↔principle warrants; two derivations give 72.** `graph/grand_ensemble.json` attributes the 73 to `principle_chair_map.md`, measured 2026-08-13 — the unpublished route in the row above. Measured 2026-09-02: the graph itself emits **72** cross edges of kind `grounds`, and the twelve per-chair headings in `mandalas/border-chairs-principles.md` sum to **72**. So the number is most likely right for the document it names and stale for the one a reader can actually reach, and **it cannot be settled from inside this repository at all**. `mandalas/movements-layer.md` carried the 73 into a merged page before review caught it | the same question as the row above — whether `principle_chair_map.md` travels. If it does not, whether the absence is re-stated against `border-chairs-principles.md` instead. Either way the correction belongs in the builder, never in the JSON, which is regenerated rather than hand-edited |
| `method/web-lineage.md` carries a **second frontmatter block inside its body** at lines 11–15, in skill format (`name:` / `description:`), followed by a duplicated H1. `check_okf.mjs` passes the page on the first block and never sees the second | whether a body-embedded frontmatter is stripped as an artifact or kept as provenance. It is the extraction defect this index already records three times, arriving in a fourth form |
| **`PROVISIONAL` is a live convention on the `Re-audit:` line and is written down nowhere.** Nine lines measured by `agile-watcher @ acaadb3` carry an interval count, and the split is clean: **n=5, 6, 7 carry the marker (`zod`, `sigstore-cosign`, `vitest`); n=8 and n=9 do not** — no exceptions, threshold between 7 and 8. Neither `tools/README.md` nor `tools/_template.md` names it, and the template’s `Re-audit` line offers three bases and not this one. `tools/git.md` measures **n=5 by hand** and carries no marker. Raised 2026-09-02 by the Workshop instance, which then withdrew it; the withdrawal was checked here and did not hold | whether the marker is `agile-watcher`’s own confidence flag — in which case a hand-measured line is out of scope — or a property of the reading, in which case `tools/git.md` is missing it. Either way, where the threshold is recorded |
| **Two of the twelve chairs have no reference page.** `chairs/` holds ten, and the absent pair is **UX Designer and Design Engineer** — verified 2026-09-02. That is a *different* pair from the glossary's missing two (Design Engineer, Reliability Engineer, corrected 2026-09-01), so this is not one inherited ten-chair era but at least two, with the **Design Engineer absent from both** | whether every chair owes a reference page, or whether `tools/yang/ux_designer.md` and `tools/yang/design_engineer.md` were always meant to serve that role for these two |
| `check_links.mjs` cannot tell a **route** from a **provenance marker** — when first counted, 111 bare names existed nowhere here: 108 provenance, and 3 links a reader would follow. **Re-counted 2026-09-24: 132** (119 on main, plus 13 once `#147` made the check read capitals). The 108/3 split was not re-derived | whether a markdown-linked bare name should fail the check while a cited one does not |

Licensed CC BY-SA 4.0.

| `method/chair-presentation-cards.md` | A first draft of one card per chair for the quorum that decides what reaches the Composer: the Agile Facilitator, the Content Designer and the Product Owner. Each card states the level the chair works at, the format it uses, and the mistake it makes when it goes too deep, drawn from the chair definitions and marked where it is an inference | Agile Facilitator, Content Designer, Product Owner | 2026-12-18 |
| `method/logic-moves.md` | The first draft of a shared vocabulary of named logic moves, each drawn from a page already in the library, with the chairs that carry it. It is the bridge between chairs and the Composer; the matrix of chairs and moves is generated from it, not kept by hand | Agile Facilitator, Content Designer, Product Owner | 2026-12-18 |
| `method/logic-moves-matrix.md` | A first matrix of the five logic moves in method/logic-moves.md against the twelve chairs. A cell is filled only where a library page names the chair for the move; a chair definition that only fits by reading is marked 'fits', and every other cell reads 'none found', not 'no'. Regenerated from the list when a move or a chair is added | Agile Facilitator, Content Designer, Product Owner | 2026-12-18 |
| `method/page-size-on-first-read.md` | The index grew from 78,136 to 94,385 bytes in seventeen days, and the Quick page reader, the open case, is untested on it. This page records the sizes, states that no cut point is measured, and proposes a budget set from a measured cut and a warning check, not a guessed number | Software Architect, Reliability Engineer, Agile Facilitator | 2026-12-20 |