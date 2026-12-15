---
type: Method
title: "The Figma method — how a design surface is actually played"
description: "Eyes first and code second: the working loop for a design surface, what the eyes read in a structured file, and why text-only spatial reasoning collapses as a layout grows"
status: draft
claim_level: documented
generated: { by: human:jkornobis, at: 2026-08-28T16:46:45+02:00 }
sources:
  - resource: https://www.figma.com/plugin-docs/api/Annotation/
    title: "Annotation — the namespaced category surface rule 20 said did not exist; the page carries getAnnotationCategoriesAsync and AnnotationCategory, and is no longer named AnnotationsAPI"
  - resource: https://github.com/jkornobis/GE-KnowledgeCenter/issues/34
    title: "Three corrections to rule 20, measured on a live FigJam board"
  - resource: https://github.com/jkornobis/GE-KnowledgeCenter/issues/66
    title: "Plugin API against REST: three reading differences and one trap, measured on two files (reported, not reproduced)"
  - resource: https://gregrobison.medium.com/drawing-conclusions-the-rise-of-visual-reasoning-in-ai-with-multimodal-visualization-of-thought-042856fd50af
    title: "Multimodal Visualization-of-Thought"
  - resource: https://arxiv.org/abs/2506.23918
    title: "Thinking with Images for Multimodal Reasoning (arXiv 2506.23918)"
  - resource: https://github.com/figma/mcp-server-guide/blob/main/skills/figma-use/SKILL.md
    title: "figma-use SKILL.md"
  - resource: https://hundredtabs.com/blog/figma-ai-design-agent-explained
    title: "Figma AI design agent explained"
  - resource: https://arxiv.org/abs/2606.24525
    title: "VisCritic (arXiv 2606.24525)"
  - resource: https://arxiv.org/html/2506.03143v1
    title: "GUI-Actor, Microsoft (arXiv 2506.03143)"
  - resource: https://uxdesign.cc/agentic-ai-design-systems-figma-a-practical-guide-6ab0b681718d
    title: "Agentic AI, design systems & Figma — a practical guide (Vallaure, UX Collective)"
  - resource: https://developers.figma.com/docs/plugins/updates/2026/06/10/update/
    title: "Plugin API 2026-06-10"
  - resource: https://www.figma.com/resource-library/design-tokens/
    title: "Figma: design tokens"
  - resource: https://atomize.tools/blog/figma-design-tokens-guide/
    title: "atomize 2026 guide"
  - resource: https://help.figma.com/hc/en-us/articles/15339657135383-Guide-to-variables-in-Figma
    title: "Figma: variables guide"
  - resource: https://help.figma.com/hc/en-us/articles/15871097384471-The-difference-between-variables-and-styles
    title: "Figma: variables vs styles"
  - resource: https://developers.figma.com/docs/plugins/api/VariableScope/
    title: "Figma: VariableScope"
  - resource: https://help.figma.com/hc/en-us/articles/5579474826519-Explore-component-properties
    title: "Figma: component properties"
  - resource: https://help.figma.com/hc/en-us/articles/38231200344599-Use-slots-to-build-flexible-components-in-Figma
    title: "Figma Learn"
  - resource: https://www.figma.com/blog/supercharge-your-design-system-with-slots/
    title: "Figma blog"
  - resource: https://developers.figma.com/docs/code-connect/
    title: "Figma: Code Connect"
  - resource: https://www.figma.com/blog/design-systems-ai-mcp/
    title: "Figma: Design Systems & AI — why MCP servers are the unlock"
  - resource: https://www.figma.com/blog/the-figma-agent-is-here/
    title: "The Figma agent is here"
  - resource: https://www.figma.com/blog/config-2026-recap/
    title: "Config 2026 recap"
  - resource: https://atomicdesign.bradfrost.com/table-of-contents/
    title: "Atomic Design"
  - resource: https://www.smashingmagazine.com/design-systems-book/
    title: "Design Systems"
  - resource: https://developers.figma.com/docs/figma-mcp-server/tools-and-prompts/
    title: "Figma MCP server, tools and prompts: the connector the reproduction ledger runs through, first-party, no date"
card: tools/figma.md
---

# The Figma method — how a design surface is actually played

Audited 2026-12-14 against https://developers.figma.com/docs/figma-mcp-server/tools-and-prompts/ (**partial**: seven of the ledger's ten rows were run again through the remote connector on a scratch file; the other three could not be, and nothing else on this page was re-checked), 2026-10-27 (**partial**, same scope) and 2026-09-22 by User Researcher — a full-page sweep against that day's live re-audit of the remote server (commit `e535f41`).

Re-audit: 30 days — measured; inherits the Figma clock, like the two connector pages, because a Figma release is what invalidates a rule here.

---
name: figma-method
description: "Eyes First, Code Second — the working method for all Figma canvas work. Perceive (screenshot, inspect) before acting, act in small atomic steps, verify visually after every mutation. Load whenever creating, editing, or reviewing anything on a Figma canvas or via the Figma API."
---

# Eyes First, Code Second — the Figma working method

**In Figma, an unseen canvas is an unknown canvas.** Never mutate what you have not just looked at; never trust a mutation you have not looked at afterward. This is not polish — spatial judgment done in text instead of on an image is the documented failure mode.

## The loop — perceive → act → verify

1. **Look before writing.** Screenshot and/or inspect the structure of the target *before* any mutation. Never act on a remembered or assumed canvas state — earlier in the session is already stale.
2. **Act small.** One logical step per operation. A failed script is atomic (nothing applied); an oversized one is the documented #1 cause of bugs. Build skeleton first, fill incrementally.
3. **Look after writing — and verify by comparison, not by glance.** Screenshot immediately after each step, not at the end of a long build, and judge the **before/after pair**, not the after alone: did the action succeed, did the task progress, and if not, what kind of error? A change invisible in the pair didn't happen — or happened somewhere it shouldn't. Validation order: **structure first** (does the node tree match intent?), **then visual** (does it *look* right — overlap, clipping, alignment, spacing?), then a targeted fix, then the next step.
4. **Judge space on the image, never on coordinates.** Overlap, clipping, balance, and alignment are decided by *seeing* the render, not by reasoning about x/y numbers in text. Address nodes by ID, name, or structure — never by coordinate arithmetic. If a spatial question arises mid-task, get a fresh screenshot before answering it.

## Why (evidence, not preference)

- **Text-only spatial reasoning collapses as complexity grows** — from ~94% to ~39% accuracy in the MVoT experiments as layouts scale up — while reasoning interleaved with images stays stable (~20% better on hard spatial tasks). Source: [Multimodal Visualization-of-Thought](https://gregrobison.medium.com/drawing-conclusions-the-rise-of-visual-reasoning-in-ai-with-multimodal-visualization-of-thought-042856fd50af).
- **"Think *with* images, not about them."** Vision must be a manipulable intermediate step in the reasoning chain, not passive initial context — the screenshot-per-step loop is exactly that. Source: [Thinking with Images for Multimodal Reasoning (arXiv 2506.23918)](https://arxiv.org/abs/2506.23918).
- **Figma's own official skill prescribes the same loop** — incremental builds, `screenshot()` within the same script that mutated, metadata-then-visual validation, small steps as the bug preventer. Source: [figma-use SKILL.md](https://github.com/figma/mcp-server-guide/blob/main/skills/figma-use/SKILL.md).
- **Figma's native design agent itself runs perceive → act → verify**, and its output quality tracks how well-organized the design system it perceives is. Source: [Figma AI design agent explained](https://hundredtabs.com/blog/figma-ai-design-agent-explained).
- **Visual evidence beats textual reasoning about change.** The before/after screenshot pair is the reliable verification signal for agents acting on a GUI; text-only reasoning "misses the visual nature of GUI state changes." Source: [VisCritic (arXiv 2606.24525)](https://arxiv.org/abs/2606.24525).
- **Coordinate generation is the weak link in visual grounding.** "Humans don't calculate coordinates before acting; they perceive targets" — attention on the image outperforms generating x/y as text. Source: [GUI-Actor, Microsoft (arXiv 2506.03143)](https://arxiv.org/html/2506.03143v1).

## What the eyes read — structure carries intent

The perceive step reads *structure*, so structure must carry the intent. What an agent extracts from a Figma file is exactly what was encoded — every gap is filled with guesswork. Source: [Agentic AI, design systems & Figma — a practical guide (Vallaure, UX Collective)](https://uxdesign.cc/agentic-ai-design-systems-figma-a-practical-guide-6ab0b681718d).

- **Semantic tokens are the non-negotiable layer.** `color/interactive/default` tells an agent what a colour *means*; a raw hex tells it nothing. Primitives exist only to be referenced by semantic tokens, never applied directly.
- **Names must match code exactly.** Component names in PascalCase, identical to the code component (`ProductCard`, never "Card — Product v2 FINAL"); property names and values agreed with the developer *before* building. One character off and Code Connect mapping fails — the agent then regenerates from scratch instead of reusing.
- **An undesigned state is a state the agent believes does not exist.** Hover, focus, disabled, error, empty, loading — each missing variant silently narrows what the agent can compose.
- **Component descriptions are read by the Figma MCP and passed as agent context.** One sentence per component ("Five-point star for ratings; filled/empty/half; interactive by default") is the cheapest leverage in the file.
- **Auto layout + token spacing + semantic layer names make a frame machine-readable.** As Vallaure puts it, a frame with auto layout and tokens "is a description" — manually placed elements with hardcoded values are only a picture. `Frame 247` tells the eyes nothing. For genuine two-dimensional structure, Figma's **grid layout mode** (`layoutMode: 'GRID'`, GA 2026, with `HUG` sizing — [Plugin API 2026-06-10](https://developers.figma.com/docs/plugins/updates/2026/06/10/update/)) is as machine-readable as auto layout and the honest choice over nested auto-layout hacks for a real grid; absolute-positioned children remain the picture, not the description.
- **The agent assembles; it does not wonder.** It never asks whether a component *should* exist or whether the spacing communicates ease — creative intent stays with the designer. (The article independently restates this system's Composer principle: the orchestra assembles, the Composer authors.)

## The 2026 mandate — tokens and slots (non-negotiable)

The "structure carries intent" section above is the *why*; this is the *bar*. Both are **mandatory** on any design-system work — the QA Engineer gates on the checklist at the end, the same way "done" on a canvas step means a checked post-mutation screenshot.

### Design tokens — three tiers, named for intent

Tokens are built in three tiers, and the tier decides whether a token may be applied to a layer at all ([Figma: design tokens](https://www.figma.com/resource-library/design-tokens/), [atomize 2026 guide](https://atomize.tools/blog/figma-design-tokens-guide/)):

- **Primitive** (the *what* — `blue/400`, `space/8`): the raw palette. **Reference-only — never applied to a layer directly.**
- **Semantic** (the *how* — `text/subdued`, `surface/brand`, `border/interactive`): role aliases. This is the layer designs actually bind to. A semantic token **points to a primitive, never to another semantic** — chained aliases are the maintenance trap Figma explicitly warns against.
- **Component-specific** (the *where* — `button/primary/bg/default`): pattern `asset/type/property/state`. Applied directly, always resolving down to a semantic.

Naming rules, all mandatory:
- **Intent, not hue.** `text/subdued`, never `text/gray` — a hue name breaks the moment a dark mode exists. The name must stay true across *every* mode.
- **DTCG-style paths that match code.** `category/role/variant` (`color/text/primary`, `spacing/gap/md`) maps 1:1 onto CSS custom properties (`--color-text-primary`) — one vocabulary shared by design and engineering, no translation layer. This is the portable convention; a Composer with a house token standard of their own binds these paths to it, but the three-tier shape and intent-naming hold regardless.
- **Modes carry more than light/dark, on the semantic layer, not new tokens.** Light/dark are values of the *same* semantic token, never a `text/primary-dark` sibling. And a mode is not only theme: Figma modes also switch **brand, locale, and density** — swap a frame's mode and spacing, copy, or palette update together ([Figma: variables guide](https://help.figma.com/hc/en-us/articles/15339657135383-Guide-to-variables-in-Figma) shows device-size and language modes explicitly). One semantic token, many modes; never a sibling token per context.

### Variables are typed, and scopes are the machine guardrail

Figma tokens are **Variables**, not the older Styles — dynamic, mode-aware, and referenceable by other variables ([Figma: variables vs styles](https://help.figma.com/hc/en-us/articles/15871097384471-The-difference-between-variables-and-styles)). Four types, each with a job:

- **Color** (fills, strokes, effects), **Number/Float** (spacing, radius, size, font-size), **String** (text content, font family, path labels), **Boolean** (toggles — bind these to a component's boolean property so one variable drives a state).
- **No composite type.** Figma has no single shadow/border token — a shadow is *composed* from Number + Color variables on its sub-fields. Don't wait for a token that doesn't exist; bind the parts.
- **Scope every token to where it may bind.** Scoping limits which properties a variable can be applied to ([Figma: VariableScope](https://developers.figma.com/docs/plugins/api/VariableScope/)) — a radius Number scoped to `CORNER_RADIUS` cannot be mis-bound as a `GAP`; a `text/*` Color scoped to `TEXT_FILL` cannot land on a frame background. Scope is how the file *prevents* the wrong token being applied, instead of trusting the next pass to notice — the token-layer equivalent of this method's post-mutation screenshot.

### Variants, properties, slots — the three axes of one component

A component varies along three independent axes, and Figma exposes **five property types** to model them ([Figma: component properties](https://help.figma.com/hc/en-us/articles/5579474826519-Explore-component-properties)). Choosing the wrong axis is the most common design-system defect an agent inherits:

- **State → Variant.** Genuinely distinct visual versions: `primary/secondary/ghost`, `default/hover/disabled`. Variants and only variants encode state.
- **Configurable knobs → Boolean / Text / Instance-swap properties.** A show/hide icon is a **boolean**; editable label text is a **text** property; a swappable nested instance is **instance-swap**. These do *not* multiply into variant rows.
- **Content structure → Slot** (below).

**The rule: reach for a property before a variant.** Every boolean modelled as a variant *doubles* the variant count — icon × size × state as variants is a combinatorial explosion; as a boolean property + variant + slot it stays flat. If the change is a toggle, a string, or a swap, it is a property, never a new variant.

### Slots — flex content without detaching

Slots (Figma — open beta March 2026, **GA June 2026** with full Plugin API support: `componentNode.createSlot()`, `slotSettings` for `stretchChildOnInsert` / `displayEmptyByDefault` / `minChildren` / `maxChildren` / `allowPreferredValuesOnly` — [Figma Learn](https://help.figma.com/hc/en-us/articles/38231200344599-Use-slots-to-build-flexible-components-in-Figma), [Figma blog](https://www.figma.com/blog/supercharge-your-design-system-with-slots/), [Plugin API 2026-06-10](https://developers.figma.com/docs/plugins/updates/2026/06/10/update/)) are flexible areas inside a main component where content can be inserted, resized, and reordered **on an instance, without detaching** — so the instance keeps receiving main-component updates. They mirror how code composes components (children / slots), which is exactly what makes them machine-readable.

- **Slots vs. variants — different axes, both required.** A **variant** encodes *state* (open/closed, default/hover/disabled). A **slot** encodes *what content goes inside* when the structure holds but the content varies. Reaching for a variant to model "a card with different inner content" is the misuse — that's a slot. State stays variants; content flex becomes slots.
- **Hard constraints (from Figma, not preference).** A slot property **cannot bind to a component's top-level layer**. On an instance, position, auto-layout flow, and constraints are editable **only from the main component**, not the slot. Min/max layer counts are **guidance, not enforced** — don't rely on them as a hard gate.
- **Adopt where detaching already happens.** Convert the components teams detach most first — dialogs, menus, modals, cards, panels. That's where slots remove the most system-breakage.
- **Preferred instances are guardrails, not walls.** Pair a slot with a preferred-instances list to steer content without forbidding it; add `Only allow preferred instances` only where the constraint is real.
- **Default content is a decision, not a default.** Pre-fill a slot when an element is near-certain in a fixed spot (an icon top-right); leave it empty to *signal* the designer must choose. Empty vs filled is intentional either way.

## Code Connect — the design → code contract

Everything above builds *in* Figma. Code Connect is the return path — and the single feature that decides whether design→code produces real code or a lookalike. It **connects components in your repository directly to components in your Figma file**, so an agent reading the design through the MCP server emits *your actual component, imports, and prop interface* rather than an autogenerated snippet that merely resembles the design ([Figma: Code Connect](https://developers.figma.com/docs/code-connect/)). Without it, the agent regenerates UI from scratch every time; with it, it reuses. This is the half of the method the perceive-loop alone can't cover: the loop makes the canvas readable, Code Connect makes the read *land on the codebase*.

- **It rides on the naming rule already stated.** Code-exact PascalCase names and props agreed with the developer (see "structure carries intent") are exactly what let a mapping resolve. One character off and it fails silently — the agent falls back to regenerating. Naming discipline and Code Connect are the same investment paying off twice.
- **Two ways to map, and a third arrived at the MCP layer 2026-09-22** ([Figma docs](https://developers.figma.com/docs/code-connect/)): the **CLI** with framework-agnostic TypeScript template files (recommended, works with any language/framework), the **UI** with GitHub integration and one-to-many mapping (one design component → its React / Swift / Android implementations), and now **`get_code_connect_suggestions` → review with the Composer → `send_code_connect_mappings`** — AI-suggested node-to-component matches, confirmed rather than authored, then bulk-saved. Map the design system's real components, not one-offs, whichever route writes the mapping. Schema-verified only — `tools/figma-mcp-remote.md`'s re-audit found the tools present and has not run either against a real file yet.
- **The read side is a first-class MCP step.** `get_code_connect_map` / `get_design_context` surface the mapping to the agent; treat pulling the mapping as part of perceive, not an afterthought. Prefer the **remote MCP server** (Figma's hosted endpoint, broadest feature set, no desktop app) and don't select huge frames — scope the read.
- **Honest constraint.** Code Connect requires a **Dev or Full seat on an Organization/Enterprise plan** — name that gate up front rather than designing a workflow that assumes it. (Figma publishes no official accuracy figure; the benefit is qualitative — real components instead of approximations — so claim that, not a number.)

## The flywheel — leave the canvas more readable than you found it

"AI strengthens your design system, which powers better AI code generation" ([Figma: Design Systems & AI — why MCP servers are the unlock](https://www.figma.com/blog/design-systems-ai-mcp/)). The agent's next perceive step reads what its last act step wrote — so documenting is part of the loop, not an afterthought.

- **After building, update what was touched**: component descriptions, semantic layer names, token bindings. The canvas is the context store; every undocumented node is guesswork left for the next pass.
- **Explore in parallel, decide with the Composer.** Generate distinct directions side by side as *options* — never a single done deal; Figma's own agent principles prescribe the same ([The Figma agent is here](https://www.figma.com/blog/the-figma-agent-is-here/)).
- **Everything stays editable.** Outputs are live, manipulable layers — never flatten, rasterize, or detach what a human (or the next agent pass) should still be able to change.
- **Steer with names, not adjectives.** Reference specific tokens, variables, components — specificity in equals fidelity out.

## The gate — the QA Engineer's Definition of Done for design-system work

"Done" on any component, token, or design-system change is not a screenshot alone — it is this checklist passed. A failing line is a defect, not a style note:

- [ ] Every colour/spacing/type value on the touched nodes resolves to a **semantic token** (a Figma **Variable**, not a Style), not a raw value or a primitive applied directly.
- [ ] New tokens follow **three tiers**, **intent-not-hue** names, **DTCG paths that match code**, and **no semantic→semantic chaining**.
- [ ] Every new variable is **scoped** to the properties it may bind to (a radius Number to `CORNER_RADIUS`, a text Color to `TEXT_FILL`) — the wrong token cannot be applied.
- [ ] Modes are values of one semantic token, not sibling tokens — and cover the contexts in play (theme, and where relevant **brand / locale / density**).
- [ ] Each varying aspect sits on the **right axis**: state → **variant**; toggle/label/swap → **boolean/text/instance-swap property** (never a new variant row); content structure → **slot**.
- [ ] Slots respect the hard constraints (no top-level binding; structural edits from the main component only) and carry **preferred instances** where content should be steered.
- [ ] Component name is **PascalCase, code-exact**; description present; every interaction state (hover/focus/disabled/error/empty/loading) designed.
- [ ] Production components are **mapped via Code Connect** (names code-exact so the mapping resolves) when the work will be consumed as code.
- [ ] Post-mutation **screenshot taken and checked** (the canvas verification invariant).

## Adjacent 2026 surfaces — know they exist, reach for them by name

Config 2026 shipped surfaces next to this canvas method ([Config 2026 recap](https://www.figma.com/blog/config-2026-recap/)). Not part of the perceive-loop, but the honest choice when the task calls for them — and as of the MCP connector's 2026-09-22 re-audit (`tools/figma-mcp-remote.md`), two of these stopped being UI-only and became directly callable:

- **Shader fills/effects** — **MCP-reachable now**: `list_shaders`, `get_shader`, `create_shader`, `update_shader`, `list_file_shaders`. Read-only became full CRUD in the 2026-08-25→09-22 interval. `create_shader`/`update_shader` both require the `figma-shaders` skill loaded first — same *"causes common, hard-to-debug failures if skipped"* shape as `figma-use`.
- **Generative Plugins** — **MCP-reachable now**: `list_generative_plugins`, `get_generative_plugin`, `create_generative_plugin`, `update_generative_plugin`. This family did not exist on the connector at all as of 2026-08-25. Requires the `figma-generative-plugins` skill first, same pattern.
- **Figma Motion** — **partially MCP-reachable**: `get_motion_context` (read keyframe data) and `export_video` (render to MP4) exist; authoring a timeline is still canvas-only. `method/figma-motion.md` carries the keyframe/timing fundamentals recorded from a reference document, not yet verified against this live API.
- **Code Layers** — **superseded 2026-10-24**: the 2026-09-22 check found no `code_layer`-shaped tool, but `send_code_to_figma` is in the connector's live listing (read, not run; see `tools/figma-mcp-remote.md`, fifth and sixth passes, and `tools/figma-code-layers.md`). The **enhanced Figma Agent**'s connectors remain a product-UI feature, not a tool a session calls, so the agent is the one item here that is still UI-only.

Steer with the feature's real name — and for the first three, that now means the actual tool name, not just naming the surface and reaching for `use_figma` to hand-build it.

## Who plays it

The **UX Designer** and the **Design Engineer** own the loop during canvas work; the **QA Engineer** holds the gate — "done" on any Figma step means a *post-mutation screenshot was taken and checked* **and the Definition-of-Done checklist above passes**, never a bare claim that the code ran. This is the visual form of the verification invariant: verified = an external artifact, and on a canvas the artifact is the rendered image plus a green checklist.

---

# Part 2 — Deployment rules from practice (merged 2026-07-29)

**Provenance, stated because it changes how to read this half.** Produced by the Figma AI Agent
during a real session — *a corporate slide template → that system's Figma documentation* —
merging the Composer's corrections in that session with Figma's own 56 built-in skill files. **Its
API claims are sourced from that session's skill files, not verified here**; each carries its
`SKILL REF` so any of them can be checked against the named skill. Everything above this line is the
older method and was written from a different surface.

## Who carries it, and when it loads

**Any musician routed to execute on the Figma canvas.** The Agile Facilitator routes the task; **the musician
picks up this skill and chooses its own instruments** — tool choice is the musician's, never the
Agile Facilitator's (Composer, 2026-07-29). Under ADR-198 this document *is* a chair's **reach** into the
Figma venue: its Yang seed, filled.

**Loads** the first time the orchestra deploys onto Figma in a session — User Researcher audits the surface
(Tool Audit trigger), then this persists for the rest of that session's Figma work.

## I — Cognitive protocol (how to think)

**1. Read all prompt text first — see `principles.md`, The Declared Circle.** Parse the whole message
before opening any attachment or image; comprehend the shape, then think, then answer. **Not restated
here on purpose:** it lives in the principle layer as *"Read all; a scrollbar is proof you have not
read it all"*, and copying it would break Unison in the same file that teaches it. The theory this
session added is worth carrying: **anchoring bias** (Tversky & Kahneman, 1974) — the first stimulus
frames everything after it, so control the frame by controlling input order. *(Composer correction.)*

**2. Learn before build.** Build only what exists in the source; never fabricate. Run discovery
first — the source file **is** the spec. *SKILL REF: `analyze-tokens` — "run discovery first, classify
second." THEORY: Atomic Design's interface inventory; Nathan Curtis — "harvest, don't invent."*

**3. Copy all first — see the shape — batch it.** Never cherry-pick before understanding the whole.
Copy everything, see what repeats, identify batches, list the unique changes, execute per batch.
*SKILL REF: `batch-modify` — `findAllWithCriteria`, scope to subtree, cache repeated reads. THEORY:
you need the full population to identify clusters; DRY applied to operations.*

**4. The canvas is 2D — compose spatially.** Figma is not a DOM and not one vertical scroll. You have
X and Y, hyperlinks, annotations, images, cross-file node links. **Group by meaning, not by sequence.**
*(Composer: "you decide the world is one dimensional.") SKILL REF: `position-nodes`, `insert-nodes`,
`duplicate-and-arrange`. THEORY: Gestalt proximity/similarity/common region; Tufte, "Envisioning
Information" (1990).*

**5. Showing Surface vs Reading Surface.** A Reading Surface is flat text, bullets, a PDF import,
instructions *about* the thing. A Showing Surface is live components, inspectable layers, visible
variable bindings, structure you can click into. **Always build the Showing Surface.** *(The Composer's
distinction.) SKILL REF: `create-documentation-page`. THEORY: this is "Show, don't tell" native to the
canvas — components ARE the show, not descriptions of them.*

## II — Structural rules (how to build)

**6. Never use Sections — always Frames.** Universal, no exceptions. **And the mechanism, measured
2026-09-02:** a `SECTION` has **no `layoutMode` and no `itemSpacing`** — the properties do not exist on
the node, so a section is structurally incapable of auto-layout. Its children keep the `y` they were
given; grow one and it overlaps its neighbour while every child still reports a correct internal
layout. The rule was already right; this is why. *SKILL REF: `convert-node-types`
— sections cannot become components; frames can, via `createComponentFromNode()`.*

**7. Atomic decomposition, discovered not imposed.** Atoms (indivisible) → molecules (atom groups) →
organisms (assemblies) → templates (content variants) → pages (real instances). **Read what exists to
find the levels.** *SKILL REF: `analyze-tokens`, `componentize-duplicates`. THEORY: Brad Frost, Atomic
Design (2013).*

**8. File structure is the architecture.** Pages have purpose — read page names before placing
anything. *SKILL REF: `manage-pages` — pages are lazy-loaded, `loadAsync()` before traversal.*

**9. Pixels are a Reading Surface; components are the world.** Use `duplicate_nodes` for **live**
structure transfer between files. Embed the minimum pixels (photos); keep the component world above.
*(Composer: "a pixel picture is a reading surface… Figma is an SVG-components world for this reason.")*

**10. Remote instances are already components.** If `node.mainComponent.remote === true` it comes from
a library — **document and reference it; never re-create it locally.** *SKILL REF: `components`,
`use-instances`. THEORY: single source of truth — don't fork what you can consume.*

**11. Batch changes — the plan is fractal.** Nodes needing the same change are a batch. List the
batches, run the universal one first, then per group. **One pass per pattern; never one-by-one when a
batch exists.** *SKILL REF: `batch-modify`.*

## III — Technical constraints (what the API demands)

**12. Load all fonts before any text edit.** Mixed-font nodes need
`getStyledTextSegments(['fontName'])`; never pass `node.fontName` directly — it can be `figma.mixed`
(a Symbol). Load before touching `.characters`, `fontSize`, `textAutoResize`, or reparenting.
*SKILL REF: `edit-text`.*

**13. Variables: bind, don't paint.** Fills/strokes → `setBoundVariableForPaint` (returns a new paint;
reassign it). Layout props → `node.setBoundVariable` (mutates directly). Colour variable values carry
alpha `{r,g,b,a}`; paint colours don't. **Cannot bind to empty fills** — add a placeholder SOLID
first. *SKILL REF: `use-variables`.*

**14. Components: `appendChild` before `componentPropertyReferences`.** Append the variant to the set
first; property IDs carry a `#` suffix, so match by prefix. `combineAsVariants` requires
ComponentNodes, not frames. *SKILL REF: `components`.*

**15. Instance geometry is locked.** Size, rotation, alignment and position of sub-layers inside an
instance are fixed to the main component. Only text, fills, visibility and slot content vary per
instance. *SKILL REF: `use-instances`.*

**16. Pages are lazy-loaded.** Only `figma.currentPage` has children loaded; other pages report **0
children with no error**. `page.loadAsync()` or `setCurrentPageAsync()` first — and
`loadAllPagesAsync()` is **not** available. *SKILL REF: `manage-pages`, `inspect-layer-tree`. Note the
failure mode: a silent empty result, not an exception.*

**17. Group → Frame has no API.** Create the frame, **capture absolute positions before moving
children** (groups auto-resize as children leave), transfer, then remove the group. Frame → Component
is `figma.createComponentFromNode(frame)`; Instance → Frame is `instance.detachInstance()`.
*SKILL REF: `convert-node-types`.*

**18. Never search libraries yourself.** All library search — components, styles, variables, top-k
assets — is reserved for the **`explore-design-systems` subagent**, and inserting library components
is the design agent's job. Plugin API is for **local, in-file** components only. *SKILL REF:
`use-design-system`. This is the Delegation Brief with a named delegate.*

**Rule 19 was killed by the Composer on 2026-09-02, and the number is retired rather than reused** —
this page runs 1–18, then 20–30. It read
*"⚠ No screenshots unless asked"*, carried from one session on the Figma AI Agent surface, and it
flagged itself as contradicting this page's own method. It reserved its own resolution for the
Composer — *"a rewrite of a live gate… the Composer's call, not a merge decision"* — and he made it:
**dead, permanently.** What leaves is that rule and the unresolved-contradiction note it carried; the
loop and the QA Engineer's gate above stand unopposed, unchanged, and were never in doubt.
`git revert` returns what left.

**20. Annotations live on the node, and only some node types have the property.** `node.annotations`
is an array on `FRAME` and on `TEXT`, empty by default — **verified read-only 2026-09-02** on a live
file. An annotation is `{ labelMarkdown, categoryId }`, and it travels with the node through moves,
renames and relayouts, which is what separates it from a comment beside the design. **Two failure
modes were reported by the estate that hit them. The first was reproduced 2026-12-14 (ledger below):** cloning a node whose annotations carry **both** `label` and `labelMarkdown` throws
*"Only one of label or labelMarkdown should be given"*, and an annotation written with `labelMarkdown` alone reads back with both fields, so a plain copy fails — set annotations fresh on a clone. **The second is still reported, not reproduced:**
categories created inside a script that later fails are orphans, since a failed `use_figma` is atomic.

**20a. The category API exists, and this rule said it did not.** The claim corrected: *"no annotation
category API was locatable on this route — `figma.getLocalAnnotationCategoriesAsync` does not exist
and no `figma` key matches `/annot/i`."* **The first half is true of a name nobody offers; the second
is false.** The surface is namespaced rather than top-level:

```
readonly annotations: AnnotationsAPI
interface AnnotationsAPI {
  getAnnotationCategoriesAsync(): Promise<AnnotationCategory[]>
  getAnnotationCategoryByIdAsync(id: string): Promise<AnnotationCategory | null>
```

Measured by Project Key on 2026-09-04 against the shipped typings, and **re-derived here on 2026-09-06
against a different build of the same file** — 467,107 bytes where theirs read 452,967 — so the claim
holds across two versions rather than one read. **The general rule this is an instance of:** a
top-level probe answers only about the top level. Searching `figma` for `/annot/i` and finding nothing
was a true statement about the wrong reference point, and `figma.annotations` sat one level down.

**20b. In FigJam the property exists on exactly one node type.** `'annotations' in node` is **true**
for `TEXT` and **false** for `SECTION`, `SHAPE_WITH_TEXT`, `STICKY` and `CONNECTOR`; FigJam has no
`FRAME` at all. **A section, a sticky, a shape and a connector cannot be annotated** — which removes
every obvious carrier a board reader would reach for. Measured on a live board, 2026-09-04.

**20c. Writing an annotation can be refused, and reading gives no warning of it.** The rule above is
explicit that it was *verified read-only*; this is the missing half. A write returned *"Cannot call
node.annotations: you don't have permission to edit annotations on this file"*. **So a workflow may be
designed against a property that reads perfectly and cannot be set** — check the write before building
on it.

**20d. An agent cannot read comments at all, and that is the routing decision.** The string `comment`
occurs **zero** times in the 467,107 bytes of the plugin typings — counted here, not inherited.
**Anything a person records as a comment is invisible to the delegate that must act on it.**

| carrier | reachable by an agent |
|---|---|
| comment | **no** — no surface of any kind |
| annotation | `FRAME` and `TEXT` only, and the write may be refused |
| **node `name`** | **yes** — every node has one, a tree read returns it, it survives moves and renames |
| a text node on the canvas | yes, and it is what the human half reads |

**So instructions left for an agent belong in the node name**, and the annotation is for the person.
That is the inversion worth holding: the field designed for commentary is the one the commentator
cannot reach.

**21. A text node carries hyperlinks per range.** `setRangeHyperlink(start, end, { type: "NODE", value:
nodeId })` and its `getRangeHyperlink` pair are **both functions — verified 2026-09-02**, alongside a
`hyperlink` property on the node. This is what turns a list of findings into a navigable index: one
line per finding, one click to the frame. A table of contents without range hyperlinks is a list.

**22. It is `dashPattern`, and `strokeDashes` does not exist.** Verified 2026-09-02 by the throw
itself: `node.strokeDashes: no such property 'strokeDashes' on FRAME node`. `dashPattern` reads `[]` on
an undashed frame. **The general rule this is an instance of:** the API surface is inconsistent across
node types, so grep the typings for the property on *that* type before assuming it exists — a wrong
property name throws, which is the good case; the bad case is a property that exists on a sibling type
and silently does nothing.

**23. `layoutSizing*` failures are value-rejections, not missing properties.** `layoutSizingHorizontal`
**exists on every scene node — verified 2026-09-02** — and reads `FIXED` on a page-level frame. So
`FILL` failing does not mean the property is absent; it means the structural context does not permit
that value yet. Append to the auto-layout parent first, then set it. **Recorded with its source:** the
sharper statement of this is in Figma's own `figma-use` skill, which the estate that reported it as a
plain "throws if not yet a child" had not read — see `tools/figma-mcp-remote.md` on the route that
serves those skills.

**24. Images and exports exist; the pixel budget is real, measured 2026-10-27.** `figma.createImage`,
`figma.createImageAsync` and `node.exportAsync` are **all functions — verified 2026-09-02**.
`exportAsync({ format: "PNG", constraint: { type: "SCALE", value } })` is the capture call. **Reproduced
2026-10-27 (see the ledger below):** `createImage()` carries a budget near 16 MP, so
a 1920×1080 frame goes through at 2× (8.3 MP) and is refused at 3× (18.7 MP) with *"Image is too large"*, while `exportAsync` makes both PNGs. Treat 2× as the practical maximum for a
full screen and 3× as available for crops — see `method/design-review.md` for why the floor is 2×.

**25. A `replace()` with no match is a silent no-op, and text nodes are where this bites.**
*Reported by the design-review source document (`method/design-review.md`). **Reproduced in both halves: the JavaScript on 2026-10-26, and on a Figma text node on 2026-12-14 (ledger below).*** `string.replace()` returns the original string unchanged when the
search string does not match — no error, no throw. In a long text node, one differing character
(curly vs. straight quote, em-dash vs. hyphen, a trailing space) makes the call succeed and do
nothing. The stated countermeasure: read the actual text content before writing replacement code —
never assume it matches what a different context showed you — and verify after every replace by
checking whether the output actually changed.

**26. A multi-part text collection is usually several nodes, not one.** *Same provenance as rule 25,
same verification state.* A design annotated with a numbered list (①②③…) may hold each item as its
**own** text node rather than one node containing the whole list. A script that searches a single
node for the full sequence finds only the first item and silently misses the rest. Before running an
operation across "the annotations" or "the findings" on a frame, enumerate all text nodes in the
relevant subtree and treat each independently — do not assume the visual grouping is a data
grouping.

**27. Auto-layout grows the child's content, not always the parent frame.** *Reproduced 2026-12-14 (ledger below): the text grew to 375 px inside a parent that stayed at 120 px and ran past its bottom edge. The first run, 2026-10-27, had not reached the overflow.* Adding even a short string (a bracketed tag, a status marker) to
text near a frame's wrap boundary can push content below the frame's edge — auto-layout resizes the
element that grew, but a fixed-height ancestor does not resize with it. Keep additions to
already-tight text short, and re-screenshot after the edit rather than assuming a small text change
is a safe one.

**28. Reading the same page through the plugin API and the REST API gives the same file, with three differences that belong to the APIs.** *Reported by another instance, issue #66, measured 2026-09-30 by porting a REST-based reading to the plugin API and comparing fingerprints (texts, instances and their components, component properties, overrides, hidden layers, layer lists, sizes). Not reproduced here: marked as reported, not verified.* A 4-screen file read identically; a 29-slide documentation file read identically in every category apart from these:

1. **Slot properties** (`type: "SLOT"`) carry an internal reference object as their value in REST and something else in the plugin API. **Compare them only within one API.**
2. **Text styling overrides:** the plugin API's `overrides[].overriddenFields` lists `fontName` and `textStyleId` on some layers where REST lists only `characters` and `fills`. **A plugin-API reader is stricter, never looser.**
3. **Broken component sets throw on read.** `componentProperties` on an instance whose component set Figma reports broken throws *"Component set for node has existing errors"* (1,651 instances on the 29-slide file), and uncaught it stops the whole reading. REST still returns properties for them. **Wrap the read per instance** and count the failures instead of letting them end the run.

**29. `skipInvisibleInstanceChildren` was `true` inside `use_figma`, and it hides the layers a reviewer most needs.** *Reported in issue #66; **reproduced 2026-10-27** (ledger below): `findAll` counted 1 text with the flag on and 2 with it set to `false`.* With it on, the invisible layers inside instances are skipped: **77 of 113 texts on one slide were missing** from a reading. A reader that must see hidden layers sets `figma.skipInvisibleInstanceChildren = false` explicitly, as its first line. This is the same trap as rule 16, a silent smaller result rather than an exception, and it is the reason a count taken through `use_figma` can disagree with one taken through REST. It **may** also bear on the 22% of instances that this library's own measurement found empty (`tools/figma-mcp-remote.md`, *Prototype edges exist in the data model*), since that scan ran through `use_figma`; that link is a question, not a finding.

**30. Two smaller observations about the `use_figma` environment, not verified beyond it.** *Same provenance.* `figma.root.name` returned `"Document"` rather than the file's name, so a script that keys on it needs a fallback. ~~**A `use_figma` return is cut at 20 kB**~~ **Not seen on 2026-10-27, on the remote connector from a Claude Code session: a 30,000-character return arrived whole**, **and again on 2026-12-14** (the ledger below). It may still hold in the reporting estate's environment, so a script that returns a full inventory should still write a digest and return the digest: a large return costs the caller its context whether or not it is cut.

## Reproduction ledger — which rules here were reported, and what the first run found (2026-10-26 and 27)

**Rules 25 to 30, and the two failure modes under rule 20, were written down from another estate's
report and marked *reported, not verified*.** That is rung 1 on the ladder in `tools/README.md`
(someone else ran it; we have not). This ledger gives each one a script, says what it needs, and
holds the status. **A status moves only on a quoted run**, with the date, the file it ran on and what
came back: a rule is *reproduced* when our run agrees with the report, and *contradicted* when it
does not. Neither word is written from memory.

| Rule | The reported claim | Script | Needs | Status |
|---|---|---|---|---|
| 25 | `string.replace()` with no match returns the text unchanged and does not throw; a curly quote or an em-dash is enough to make it miss | node, below | nothing, it is plain JavaScript | **reproduced 2026-10-26** (node v26.7.0): a curly quote and a hyphen-for-em-dash each returned the text unchanged, no throw. *This confirms the language, not a Figma behaviour; the Figma-specific half of the rule (text nodes where it bites) is not run* |
| 26 | a numbered list on a canvas is often several text nodes, not one | none | a claim about how designers structure content, not about the API | **cannot be run as a script**; stays reported |
| 27 | auto-layout grows the child's content, not always a fixed-height ancestor | **S27** | a fixed-height auto-layout parent | **partly reproduced 2026-10-27**: a text in a parent fixed at 120 px grew from 15 to 75 px and the parent stayed at 120. *The overflow the rule warns of was not reached: 75 px still fit inside the padding.* |
| 24 | `createImage()` has a budget near 16 MP: 2× on 1920×1080 passes, 3× fails | **S24** | a scratch file | **reproduced 2026-10-27**: `createImage` on the 2× PNG (8.3 MP) returned an image of 3840×2160; on the 3× PNG (18.7 MP) it threw *"in createImage: Image is too large"*. `exportAsync` produced both PNGs (37,517 and 80,565 bytes), so the limit is on `createImage` and not on export |
| 20 | cloning a node whose annotations carry both `label` and `labelMarkdown` throws | **S20** | a file where annotations may be edited | **not reproduced, and blocked**: the first write was refused with *"Cannot call node.annotations: you don't have permission to edit annotations on this file"* (the rule's own 20c wording, on a Starter-plan file). The both-fields claim was not reached |
| 28.1 | slot properties differ in value between REST and the plugin API | none yet | a file with a slot and a REST token | not reproduced |
| 28.2 | the plugin API lists `fontName` and `textStyleId` in `overriddenFields` where REST lists `characters` and `fills` | none yet | a file with text overrides and a REST token | not reproduced |
| 28.3 | `componentProperties` throws "Component set for node has existing errors" on an instance of a broken set | **S28** | a file that has broken component sets | **not reproduced 2026-10-27**: a set built from two variants with the same name read cleanly (0 throws on 2 instances), so *duplicate variant names* is not the condition. The condition that produces the error is unknown here |
| 29 | `figma.skipInvisibleInstanceChildren` is `true` in `use_figma`, and with it on, hidden texts inside instances are missing | **S29** | a file with an instance that holds a hidden text | **reproduced 2026-10-27**: the flag read `true`; on an instance holding one visible and one hidden text, `findAll` counted **1** text with the flag on and **2** with it set to `false`; the flag was restored |
| 30 | `figma.root.name` returns `"Document"`; a `use_figma` return is cut at 20 kB | **S30** | any file | **half reproduced, half contradicted 2026-10-27**: `figma.root.name` returned `"Document"`. A return of **30,000 characters arrived whole** (all thirty chunks, `[00]` to `[29]`), so the 20 kB cut was **not seen on this route** |

**First run, 2026-10-27.** Through the remote connector from a Claude Code session, on a scratch file the Composer allowed, in a Starter-plan team where he holds a Full seat. **Reproduced: 24, 25, 29 and the `"Document"` half of 30. Partly: 27. Contradicted on this route: the 20 kB cut in 30. Tried and not reproduced: 28.3. Blocked: 20. Unrunnable as a script: 26. Not run: 28.1 and 28.2, which need a REST token and a slot property.**

**Second run, 2026-12-14.** Through the remote connector from a Claude Code session, on **one scratch file the Composer named** (one empty page before and after; page children counted 0 at the end). Nine `use_figma` calls, each creating and removing its own scratch nodes. **Where a row above and a row here disagree, this run is the later reading.**

| Rule | Quoted result |
|---|---|
| 20 | **Reproduced.** The write was *accepted* on this file (the 2026-10-27 file refused it). Read back, `[{"label":"note one","labelMarkdown":"note one"}]`: an annotation written with `labelMarkdown` alone returns **both** fields. Copying it onto a clone threw *"in set_annotations: Property "annotations" failed validation: Only one of label or labelMarkdown should be given. at index 0"*. `figma.annotations.getAnnotationCategoriesAsync()` returned 4 categories. **20c (a refused write) was not met on this file, so it is a property of the file or plan, not of the API** |
| 24 | **Reproduced identically.** `exportAsync` 2× gave 37,517 bytes and `createImage` on it 3840×2160; `exportAsync` 3× gave 80,565 bytes and `createImage` on it threw *"in createImage: Image is too large"* |
| 25 | **Figma half now reproduced.** On a text node holding a curly quote and an em-dash, `replace()` with a straight quote and with a hyphen each left the text unchanged, with no throw |
| 27 | **Reproduced, overflow reached.** Parent fixed at 120 px: the text measured 15, then 60, then **375 px**, with its bottom at 383 px, while the parent stayed 120. The 2026-10-27 run had stopped at 75 px, inside the padding |
| 28.3 | **Still not reproduced, four more conditions tried:** variants named `P=A` and `P=A`; two non-property names; mismatched property names `A=1` and `B=2`; mixed `P=A` and `no-equals`. `componentProperties` read without a throw on an instance of each set. The condition that produces the error is still unknown here |
| 29 | **Reproduced again.** The flag read `true`; one visible and one hidden text counted 1 with it on and 2 with it off; restored |
| 30 | **Again `"Document"`** for `figma.root.name` (the file is named AUDIT-Figma), and a **30,000-character return arrived whole**, `[00]` to `[29]` |

**Not run:** 26 (not a script), 28.1 and 28.2 (need a REST token and a slot property). **Row status after two runs:** reproduced 20, 24, 25, 27, 29, and the `"Document"` half of 30; contradicted on this route, twice, the 20 kB cut in 30; not reproduced 28.3; unrunnable 26; not run 28.1 and 28.2.

**What the first run changes.** Rule 29 is now a measured fact on this route and the one that matters most: a hidden text inside an instance is simply not counted until the flag is set to `false`. Rule 24 is a measured limit: stay under about 16 MP for `createImage`. **Rule 30's 20 kB cut did not happen here**, which does not make the Workshop wrong: its environment may differ from this one (another client, another return path). A claim that holds in one environment and not another is recorded as both, with each environment named.

**Two deviations from the scripts printed below, for the record.** S30 returned a chunked 30,000-character string so the cut point would be readable, instead of the single 25,000-character string. S24 was run twice: once as printed, which passed at both scales as the ledger warned, and once feeding the exported PNGs to `createImage`, which is where the budget lives.

**The scripts are read-only unless a note says otherwise, and each returns a small object.** Run them
through `use_figma` on a file the Composer names or creates, never on a client file. The Composer's
word is needed first, because `use_figma` is a write-capable tool and the rule here is that nothing
touches a real file unasked.

```js
// S29 — rule 29. Read-only; restores the flag.
const flag = figma.skipInvisibleInstanceChildren;
const inst = figma.currentPage.findOne(n => n.type === 'INSTANCE');
if (!inst) return { flag, note: 'no instance on this page' };
const withFlag = inst.findAll(n => n.type === 'TEXT').length;
figma.skipInvisibleInstanceChildren = false;
const withoutFlag = inst.findAll(n => n.type === 'TEXT').length;
figma.skipInvisibleInstanceChildren = flag;
return { flag, withFlag, withoutFlag };   // reported: flag true, and withoutFlag > withFlag where a text is hidden
```

```js
// S30 — rule 30. Read-only. The caller measures how much of "big" came back.
return { rootName: figma.root.name, big: 'x'.repeat(25000) };   // reported: "Document", and big cut near 20,000
```

```js
// S28 — rule 28.3. Read-only; counts failures instead of stopping on the first.
const insts = figma.currentPage.findAll(n => n.type === 'INSTANCE').slice(0, 3000);
let threw = 0, first = null;
for (const i of insts) { try { i.componentProperties; } catch (e) { threw++; first = first || String(e.message).slice(0, 80); } }
return { instances: insts.length, threw, first };   // reported: threw > 0 only where a component set is broken
```

```js
// S24 — rule 24, partial. WRITES a scratch frame and removes it. Scratch file only.
const f = figma.createFrame(); f.resize(1920, 1080);
const out = {};
for (const s of [2, 3]) {
  try { const b = await f.exportAsync({ format: 'PNG', constraint: { type: 'SCALE', value: s } }); out['x' + s] = b.length; }
  catch (e) { out['x' + s] = String(e.message).slice(0, 80); }
}
f.remove();
return out;   // reported budget is on createImage, so a pass here proves only that export works
```

```js
// S27 — rule 27. WRITES a scratch frame. Scratch file only.
const outer = figma.createAutoLayout('VERTICAL', { paddingTop: 8, paddingBottom: 8, paddingLeft: 8, paddingRight: 8 });
outer.primaryAxisSizingMode = 'FIXED'; outer.counterAxisSizingMode = 'FIXED'; outer.resize(200, 120);
const t = figma.createText(); outer.appendChild(t); t.characters = 'short'; t.textAutoResize = 'HEIGHT'; t.resize(184, t.height);
const before = { textH: t.height, outerH: outer.height };
t.characters = 'a much longer line of text that has to wrap onto several lines inside this narrow fixed-height parent';
return { before, after: { textH: t.height, outerH: outer.height } };   // reported: the parent does not grow with the child
```

```js
// S20 — rule 20. WRITES a scratch frame; needs a file where annotations may be edited.
const fr = figma.createFrame(); fr.annotations = [{ labelMarkdown: 'note one' }];
const cl = fr.clone();
try { cl.annotations = fr.annotations; return 'copy ok'; } catch (e) { return String(e.message); }   // reported: "Only one of label or labelMarkdown should be given"
```

```js
// Rule 25 — node, no Figma needed. Prints whether each replace() left the text unchanged.
const s = 'Don\u2019t forget the em\u2014dash';
console.log(s.replace("Don't forget", 'x') === s, s.replace('em-dash', 'x') === s);   // true true
```

## IV — Reading list (from the same session)

Brad Frost, [*Atomic Design*](https://atomicdesign.bradfrost.com/table-of-contents/) (2013) · Nathan
Curtis, *Modular Web Design* (2009) · Alla Kholmatova,
[*Design Systems*](https://www.smashingmagazine.com/design-systems-book/) (2017).
