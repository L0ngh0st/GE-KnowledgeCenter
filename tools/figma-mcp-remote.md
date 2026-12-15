---
type: Tool
title: "Tool: Figma MCP — the remote servers"
description: "The fileKey-scoped Figma MCP servers: 42 tools listed live 2026-10-24 (37 recorded 2026-09-22, 33 before that), Generative Plugins as a whole new MCP-reachable family, shaders gaining write, and a re-audit forced by the calendar rather than by a finding"
status: draft
claim_level: documented
serves: [UX Designer, Design Engineer, Content Designer, Accessibility Specialist]
generated: { by: human:jkornobis, at: 2026-08-25T23:58:02+02:00 }
sources:
  - resource: https://developers.figma.com/docs/rest-api/rate-limits/
    title: "Figma REST API"
  - resource: https://context7.com/?q=figma
    title: "context7.com/?q=figma"
  - resource: https://mcp.figma.com/mcp`
  - resource: https://mcp.figma.com/mcp
  - resource: https://developers.figma.com/docs/figma-mcp-server/tools-and-prompts/
    title: "Figma MCP server — tools and prompts (re-read 2026-09-22)"
  - resource: https://help.figma.com/hc/en-us/articles/32132100833559-Guide-to-the-Figma-MCP-server
    title: "Guide to the Figma MCP server (re-read 2026-09-22)"
  - resource: https://www.figma.com/blog/how-we-built-generative-plugins-and-shaders/
    title: "Behind the Build: Generative Plugins and Shaders at Figma"
card: tools/figma.md
---

# Tool: Figma MCP — the remote servers

Audited 2026-12-14 against https://developers.figma.com/docs/figma-mcp-server/tools-and-prompts/ (**partial**: the tool listing, `whoami`, `create_session`, `get_metadata`, nine `use_figma` calls and one `send_code_to_figma`, the last ten on one scratch file; no other tool run — see the sixth pass), 2026-10-24 (**partial**, same scope — fifth pass) and 2026-09-22 by User Researcher (re-audit; first pass 2026-08-25, superseded below). MCP-mediated, `fileKey` + `nodeId` scoped. Authenticated — verified by a live successful call this session, not by the environment's own connector-status banner, which is a finding in itself (see below).

Re-audit: 30 days — measured; authority `agents/tools/yang/ux_designer.md` (four Config 2026 capabilities landed inside one audit interval, and this pass found more of the same shape)

**Chair:** UX Designer carries this product (`roster.md`); Design Engineer requires the token lever it serves. Also `Serves:` Content Designer and Accessibility Specialist.
**Lineage:** the UX Designer's leap — *design as a shared act*, Photoshop (1990) → **Figma** (Sept 2016, browser + multiplayer), against paper and paste-up. Lag **~40 years**. `project/tools_lineage_full.md`
**Route identity:** large tool set, **`fileKey` and `nodeId` required**. If a Figma tool takes no `fileKey`, it is the desktop server — see [`figma-mcp-desktop.md`](figma-mcp-desktop.md). *(Until 2026-10-24 this said "no parameters"; the desktop server now declares an optional `nodeId` on half its tools.)*

**This page earns its date, and it is the first one that could.** The re-audit below ran live against
this route while the desktop route stayed unreachable — which is exactly the split's purpose. See
[`figma.md`](figma.md) for the router.

**2 · Tools that did not exist in the 27-tool inventory.** That count is superseded:

- **`list_file_components_for_code_connect`** — *"every component and component set **published** to a file's library, with the cross-component **dependency graph** needed to plan Code Connect **in bulk**"*, one entry per component with exhaustive variant options, defaults, instance counts and internal-vs-external dependencies. Takes only a `fileKey`. **This is the most consequential finding of the re-audit** — see below.
- **`get_context_for_code_connect`** — deep descendant tree for one known component, property definitions with types and variant options.
- **`generate_figma_design`** — captures a **live web page by URL** (localhost or external) into an existing Figma file; poll-based, 50 MB cap, single-use capture IDs.
- **`search_design_system`** — query components, variables and styles across libraries; explicitly one intent per query, no OR semantics.
- **`create_design_system_rules`** — now present on the desktop server too.

**3 · `list_file_components_for_code_connect` lands directly on the mission's blocked number.** `brain/orchestra_decisions_log.md` records a client system's mapping distance as **zero of 121 components mapped**, and Code Connect is pillar #1. This tool exists precisely to make that tractable: *"the flat whole-file graph for **dependency-ordered, batched** template generation"*, as opposed to per-component work. **Availability is verified by schema; throughput is not** — nothing has been run against a real file, and that is the next Tool Audit action rather than a claim.

**4 · `add_code_connect_map` is richer than "two tiers".** It now carries a **16-value `label` enum** — React, Web Components, Vue, Svelte, Storybook, Javascript, Swift, Swift UIKit, Objective-C UIKit, SwiftUI, Compose, Java, Kotlin, Android XML Layout, Flutter, Markdown — plus `template` (executable JS) and `templateDataJson`. A mapping is now **per framework**, which the Design Engineer's Yang chain did not account for.

**5 · `get_screenshot` changed its economics.** It now takes `maxDimension` (default 1024, max 65536) and **returns a short-lived URL plus curl instructions rather than inline base64** — base64 is opt-in via `enableBase64Response`, *"strongly preferred because it uses far fewer tokens"*. It also works on FigJam (`/board/`) and Slides (`/slides/`) now, and reports `original_width`/`original_height` alongside the rendered size so a caller can decide whether to re-request larger.

**6 · `get_metadata` with no `nodeId` lists the file's top-level pages** — an affordance for "I don't know which page yet" that did not exist in the audited set.

**7 · And `use_figma`'s own description carries the *why*, which is worth noting against ADR-268.** It states outright: Inter's style is **"Semi Bold"** not `SemiBold`, and **"Extra Bold"** not `ExtraBold`; you **must** use `await figma.setCurrentPageAsync(page)` because assigning `figma.currentPage` is unsupported; and `loadAllPagesAsync`, `setPluginData` and `createImageAsync` are **not supported API**. That is *"don't do X, do Y, because…"* in a tool description — the `Why: carries` test, passed by the MCP layer where the Plugin API reference itself scores `reference only`.

**Why this page is the longest in the estate, stated so its size is not misread as importance.** The Composer, 2026-08-08: *"figma.md is only the first page existing detailed because figma is my main working surface."* **Page detail tracks his attention, not architectural weight** — and the corollary is uncomfortable and worth keeping: `cowork.md` is 105 lines of mostly open questions while its own text says Cowork is *"the surface doing most of the Composer's actual work"*. **The best-documented surface is the one he watches; the least-documented is the one he cannot.**

## MCP server — canonical docs (2026-07-20, User Researcher via Context7)

Pulled from the official `figma/mcp-server-guide` (Context7 library `/figma/mcp-server-guide` — High reputation, 2581 snippets), not recalled. This documents the **server contract** — connection, seats, and the doc-sanctioned purpose of each tool — complementing the hands-on tool-inventory already logged above (line 67's "all 27 tools").

**Connection & hosting**
- Endpoint: `https://mcp.figma.com/mcp`, Streamable HTTP. Config is universal across VS Code, Cursor, Claude Code: `{"mcpServers":{"figma":{"type":"http","url":"https://mcp.figma.com/mcp"}}}`. Any editor supporting Streamable HTTP can connect.
- **Write-to-canvas (create/modify frames, components, variables, auto-layout) is remote-server-only** — not available via a local desktop-app connection. This matches the surface this project already runs on: `use_figma` / `generate_figma_design` / `create_new_file` are the live write path here, confirming we're on the supported remote server, not the desktop bridge.
- For Code Connect, `nodeId` is **required on remote**, optional on desktop.

**Seats & rate limits** (source: `mcp-server-guide/README.md`)
- **Dev or Full seat** (Professional / Organization / Enterprise plans) → per-minute rate limits matching Tier-1 [Figma REST API](https://developers.figma.com/docs/rest-api/rate-limits/).
- **Starter plans, or View / Collab seats** → hard cap of **6 tool calls per month**. Worth knowing before scripting anything call-heavy against an under-seated account.

**Doc-sanctioned tool purposes** (source: `README.md`, `skills/figma-implement-motion/SKILL.md`, `skills/figma-generate-library/references/code-connect-setup.md`, `figma-power/steering/*.md`)

| Tool | Canonical purpose (per docs) |
|---|---|
| `get_design_context` | "Structure of record" for a node — hierarchy, sizing, styling, assets, Code Connect hints. Emits a React + Tailwind representation as the translation foundation. Requires `fileKey` + `nodeId`. |
| `get_metadata` | High-level node map. Use when a `get_design_context` response is too large, then fetch specific child nodes targeted (`get_metadata(fileKey, nodeId)`). |
| `get_variable_defs` | Extracts design tokens — colors, spacing, typography — so generated code references the exact values. |
| `get_screenshot` | Visual render of a selection. |
| `create_design_system_rules` | Takes `clientLanguages` + `clientFrameworks`, returns a template for structuring DS rules; then you analyse the codebase (component organisation, styling approach, patterns, architecture) before finalising. |
| `add_code_connect_map` | Maps one Figma node → code component. Two tiers: **simple** (component path + name) or **template** (executable JS rendering snippets from instance property values). Key params: `nodeId`, `fileKey`, `source`, `componentName`, `label`. |

Note: Context7 also surfaces third-party servers that are **not** Figma's official one — `glips/figma-context-mcp`, `southleft/figma-console-mcp`, `sethdford/mcp-figma`, `xlzuvekas/figma-copilot`. Only `/figma/mcp-server-guide` is first-party; the others are community re-implementations and should not be conflated with the server this repo uses.

## Context7 library index for Figma (2026-07-20, User Researcher)

Curated from Context7's `?q=figma` search — the libraries worth resolving for **this project's stack** (Figma MCP, Code Connect, design tokens, plugin authoring, REST API, TS/React design-to-code), so a session can grab the right `/org/project` ID without re-searching. **Filter applied: Trust ≥ 7.5 AND in-stack relevance.** **Trust** is Context7's source-reputation score (0–10; 10 = first-party/official); **Snippets** = indexed code examples; **Bench** = benchmark quality score (100 max, 0 = not yet scored). Source: [context7.com/?q=figma](https://context7.com/?q=figma) via the search API. Full unfiltered list (30 entries) is in git history if the stack ever widens.

### First-party — official Figma (`/figma/*` and official Figma sites)
| Library | ID | Trust | Snippets | Bench |
|---|---|---|---|---|
| Figma Learn (help center) | `/websites/help_figma_hc_en-us` | 10 | 26,106 | 83 |
| Figma Plugin API (dev site) | `/websites/developers_figma` | 10 | 6,945 | 78.49 |
| Figma Plugins (dev site) | `/websites/developers_figma_plugins` | 10 | 4,610 | 77.12 |
| Figma MCP Server guide | `/figma/mcp-server-guide` | 9.6 | 2,581 | 72.4 |
| Figma Plugin API typings | `/figma/plugin-typings` | 9.8 | 685 | 59.16 |
| Figma REST API spec | `/figma/rest-api-spec` | 9.8 | 463 | 75.73 |
| Figma Code Connect | `/figma/code-connect` | 9.8 | 363 | 72.56 |
| Figma + FigJam Plugin Samples | `/figma/plugin-samples` | 9.6 | 139 | 65.4 |

`/figma/mcp-server-guide` is the one this repo's MCP surface runs on (see the canonical-docs section above).

### Third-party / community
| Library | ID | Trust | Snippets | Bench | Why kept |
|---|---|---|---|---|---|
| Figma Types (TS defs) | `/iamtekeste/figma` | 8.8 | 5,418 | 79.54 | Type-safe Figma dev in TS |
| Figma Console MCP Server | `/southleft/figma-console-mcp` | 9.6 | 1,437 | 88.94 | Dense MCP worked examples |
| Tokens Studio (plugin docs) | `/tokens-studio/tokens-studio-for-figma-plugin-docs` | 8.3 | 1,082 | 82.95 | Design tokens |
| Figma Context MCP | `/glips/figma-context-mcp` | 8.9 | 688 | 91.53 | Highest-bench MCP docs |
| Create Figma Plugin | `/yuanqing/create-figma-plugin` | 9.8 | 201 | 62.33 | Plugin-authoring toolkit |
| Figma Export (SVG/SCSS) | `/marcomontalbano/figma-export` | 8.8 | 175 | 69 | Design→code asset export |
| Ronas IT Figma Export | `/ronasit/ronasit-figma-export` | 8.4 | 88 | 0 | Figma frame → React JSX |
| Figma to Code | `/bernaferrari/figmatocode` | 9.3 | 25 | 0 | Design→responsive code |

Reading note: high Trust ≠ high Bench — e.g. `glips/figma-context-mcp` (Trust 8.9, Bench **91.53**) documents better than several first-party sites, while some 10-Trust official pages score low on benchmark for thin/edge content. Pick by task: first-party for API/contract certainty, `glips` or `southleft` when you want dense worked examples.

**Dropped from the raw 30 (with reason)** — so the filter is auditable and reversible:
- *Not our stack:* Figma-to-SwiftUI (`daetojemax`, iOS — Trust 4), Cursor Talk To Figma (`sethdford`, Cursor-specific), Unity Importer (`cdmvision`), Uno Platform (`unoplatform`, C#/XAML).
- *Below Trust 7.5:* Figma Copilot (`xlzuvekas`, 4.8), Dodo Payments demo (`dodopayments`, 5.9), JSON-to-Content (`lucsy3012`, 6.8).
- *Niche one-off:* Leading Trim (`markdalgleish` — typography-trim plugin, high Trust but single-purpose).
- *Unused surface:* the three Widgets libraries (`developers_figma_widgets`, `figma_widget-docs`, `figma/widget-typings`) — Figma widgets aren't used here; plugins are.
- *Redundant:* Figma REST API "files" site (`developers_figma_rest-api_files`, 2 snippets — covered by `rest-api-spec`); two duplicate Tokens Studio entries (`websites/tokens_studio`, `tokens-studio/figma-plugin` — kept the higher-bench plugin-docs one).

### Figma serves agent skills over this route — verified by use, 2026-09-01

**Config 2026 (2026-06-24) shipped reusable slash-command skills for the Figma Agent, and no page in this library had noticed.** It is the one Config capability that was absent everywhere here, and it is the one that matters most to an estate which is itself a skill.

**What is verified, by having done it rather than read it:** the connector's own server instructions declare `/figma-use` **MANDATORY before every `use_figma` call**, and serve skills as MCP resources at `skill://figma/<name>/SKILL.md` when no plugin is installed. Six are named on the route used here — `figma-use`, `figma-generate-design`, `figma-generate-library`, `figma-code-connect`, `figma-use-figjam`, `figma-create-new-file`. This session loaded `figma-use` before its first `use_figma` call and every call after.

**Eight, not six, as of the 2026-09-22 re-audit.** The two new tool descriptions found that pass carry the same *"you MUST load the skill first"* clause: `create_shader`/`update_shader` name `figma-shaders`, and `create_generative_plugin`/`update_generative_plugin` name `figma-generative-plugins`. Neither was loaded this session — no shader or plugin was created — so this is a schema-read fact, not a used one, same caveat as the tools themselves.

**Three things follow, and the third is the one worth arguing about.**

1. **A tool that ships its own skills changes what a Tool Audit is for.** `protocols/tool-audit.md` assumes the orchestra discovers a surface's capabilities. Here the vendor supplies the operating instructions, versioned with the tool, and the audit's job shifts from *discovering* to *deciding whether to trust what shipped*.
2. **The skill is a prerequisite, not a convenience** — the server states that skipping it *"causes common, hard-to-debug failures"*. That is a capability fact about the route and belongs on this page, not in method.
3. **This is a vendor writing down the convention for its own instrument** — the thing `tools/chair-levers.md` calls a lever index and this library builds by hand, per chair, from a musician's own hands. **Whether a vendor-supplied skill can substitute for one is unresolved and is not decided here.** It arrives with the vendor's interests in it, and it has not been through a Chair Review.

## Limit — no tool here enumerates a team (2026-09-22)

**Every tool on this connector is `fileKey`-scoped or account-scoped; none is `teamId`-scoped.**
Verified against the full 37-tool schema during the 2026-09-22 re-audit: no tool lists a team's
folders, no tool lists the files inside a folder. `whoami` returns which plans/teams exist; nothing
here walks into one. **A GE trying to map a team's files and folders through this connector is not
missing a parameter — the capability is not on this surface.** The REST API is — see
`method/figma-team-map.md` for the procedure, current endpoints, and why a procedure that worked a
month ago on the old v1 `projects` endpoints can now return an incomplete picture.

## Limits — what a reaction is not (2026-09-01, corrected by the Composer)

**Reactions carry navigation and component-state plumbing. They do not carry designed flow, and on a file under construction they are not supposed to.**

Measured on a real file: of the 13 reactions on one terminal screen, ten were `ON_HOVER → CHANGE_TO` variant swaps on nav items and buttons, two were overlays, one was a frame-level `NAVIGATE`. **None of them was the flow the designer had in mind.** That flow was authored *spatially* — screens placed in reading order, `UC8_S1` through `UC8_S7` as siblings on the canvas — with no edge of any kind between them.

**The Composer's rule, and it is the reason rather than the symptom: prototype linking is useful to show at the end, not while building.** Links are wired when there is something to demonstrate — a walkthrough, a handoff, a stakeholder review. Wiring them during construction is waste, because every re-order breaks them, and re-ordering is what construction *is*. Component states are the opposite: authored once and reused, which is why they are the reactions that exist mid-build.

**Three consequences for an agent working in Figma.**

1. **Resolving `destinationId` reads the demo layer, not the design.** A traversal that finds no flow edges has learned that the file is still being built — which is information, not a gap.
2. **Absence of edges mid-construction is correct, and reporting it as a defect is the error.** The finding *"no prototype connection between these two screens"* is true and is a statement about phase, not about quality.
3. **The flow is still readable, just not as edges** — sibling order on the canvas, and text continuity across frames. That is `tools/figma-method.md`'s *eyes first* and the reason it holds: the relationships that matter during construction are visual, and the eye is the instrument that reads them.

**So the section above is a capability fact and this is its boundary.** Both are needed: an agent that believes there are no edges will miss what the tool can do, and an agent that reads edges as flow will misreport a file in progress.

## Second pass — 2026-08-25, through the *other* MCP route

**The Composer asked for the Dev Mode MCP server to be enabled and the page re-audited. The switch is
his — it lives in Figma's own Preferences menu and needs a client restart, and no orchestra
instrument reaches a native app's settings.** But probing before concluding found something the page
did not model: **there are two MCP routes to Figma, not one**, and the second is live.

**The connector route is authenticated and working.** `whoami` returns the Composer's handle and
three plans — an archived View team, a personal Full seat, and a **Full seat on the organisation
tier**. That incidentally **verifies a constraint this estate had only ever asserted**:
`ux_designer_references.md` says Code Connect *"requires a Dev or Full seat on an Org/Enterprise
plan"*, and the seat is there.

**The tool inventory has moved, and the page's own number is the evidence.** This page records
*"all 27 tools inspected"* (2026-07-04). The connector now exposes **33**, and the eight that are new
are whole capability families rather than refinements:

| Family | Tools |
|---|---|
| Shaders | `get_shader_effect`, `get_shader_fill`, `list_shader_effects`, `list_shader_fills` |
| Motion | `get_motion_context` |
| Video | `export_video` |
| FigJam · diagrams | `get_figjam`, `generate_diagram` |
| Skills | `get_figma_skill`, `read_skill_uri` |
| **Weave** | `weave_list_tools`, `weave_run_tool`, `weave_get_tool_inputs`, `weave_get_tool_run_output`, `weave_cancel_tool_run`, `weave_upload_asset` |

**Weave is present and not linked.** `weave_list_tools` returns a setup instruction — the Figma
account is not linked to Weave — so the family exists on the connector and is unprovisioned for this
estate. Dated, and cheap to change.

**The recorded limit is NOT falsified, and saying so is the point.** This page states *"the Figma MCP
cannot invoke an existing plugin — custom or Community — by name or ID."* Weave tools are **published
Weave workflows** (`app.weavy.ai`), a different product; they are not Figma Community plugins. The
limit stands exactly as written. **A new tool family that looks like it might lift a limit is not
evidence that it did.**

### Prototype edges exist in the data model — introspected live, 2026-09-01

> **Read this together with *Limits — what a reaction is not*, below.** Edges existing is a fact about the tool. It is **not** a licence to read flow by resolving them, and this section was written before that distinction was understood.

**Recorded because a page of this library implied otherwise by silence: no Figma page here mentioned prototype edges at all, and an observation from another estate concluded that flow relationships *"have no edges in the graph"*.** Run through `use_figma` on the connector route, read-only, against a real production file:

| Reading | Result |
|---|---|
| `reactions` on a node | **present and populated** — `1,236` nodes carry non-empty reactions on one page of 24,965 |
| A sampled edge | `trigger: ON_CLICK` → `actions: [{ type: 'NODE', destinationId: '2910:102455', navigation: 'NAVIGATE' }]` — a real directed edge with a destination |
| `setReactionsAsync` | **present** — the edges are writable, not merely readable |
| `PageNode.flowStartingPoints` | **present and named**: ten entries, e.g. *"Flow 1 — Onboarding & First Chat"*, *"UC-3 — Summarize Request"* |
| Same file, a second page | `773` of `32,730` nodes with reactions |

**The scope of the claim, declared.** This establishes that the flow graph is in the data model and reachable in one call. **It does not establish that any particular pair of frames is linked** — flow starting points name entries, not transitions, and only some Use Cases on that page had one. A specific *"screen A does not link to screen B"* finding can still be true, and is a statement about the file rather than about Figma.

**Route matters, and it is the whole lesson.** The **Plugin API** carries the complete reaction — trigger, actions, destination, writable. The **REST API** exposes only `transitionNodeID`, `transitionDuration`, `transitionEasing`, **and only the first reaction per node** (Figma developer docs, read 2026-09-01). The **node tree alone** carries nothing. *"The number was about the layer, not the subject"* (`tools/README.md`) — a reader who traverses children and concludes there are no edges has measured the traversal.

**One claim from that estate corroborated rather than contested**, since the same scan measured it: an `INSTANCE` with zero children satisfies a tree query and renders nothing. On that page, **1,530 of 6,939 instances have zero children (22%) and 881 are hidden (12.7%)**. `node.type === 'INSTANCE'` is not proof of functional presence.

### Verified live through the connector route, 2026-08-25

| Claim | Result |
|---|---|
| Authentication and seat | **Full seat, organisation tier** — which verifies the Code Connect precondition `ux_designer_references.md` had only asserted |
| Tool inventory | **33**, against *"all 27 tools inspected"* recorded 2026-07-04 |
| New families since | shaders (4), motion, video export, FigJam, diagram generation, skills (2), **Weave** (6) |
| Weave state | **present, not linked** — returns a setup instruction |
| `get_metadata` by fileKey | works; lists top-level pages without a node id, and surfaces the current selection |
| **`get_code_connect_map`** | **`{}` — zero mappings** on the page tested |
| `get_libraries` | works — **six team libraries subscribed**; organisation and community libraries available, paginated |

**The Code Connect reading is the one that matters, and its scope is narrow on purpose.** It
corroborates the **0 of 121** distance recorded in the decision log **for the page tested**, not
across the estate. One page of one file is what was measured, and that is what is claimed.

**One incidental finding about the file itself, not the tool:** `project/project_team_review.md`
records a page `306:3` named for the project. The file's only top-level page today is `1840:2`,
named for something else entirely. **The project record is stale** — noted here because it was found
here, and it belongs in that file rather than this one.

## Third pass — 2026-09-22, forced by the calendar (28 days, urgent)

**Triggered by the re-audit cadence, not by a reported break.** The Composer asked for this one by the
clock rather than by a symptom — *"28 days and lot has moved since"* — and the live count backs the
premise: **37 tools now, against 33 on 2026-08-25.** One family that did not exist a month ago is now
a full MCP surface; another gained write; one previously-verified tool could not be found at all.

**0 · The environment's own connector-status banner was wrong, verified by immediately doing the thing it said would fail.** This session opened with a system notice listing Figma among MCP servers requiring authorisation before use. The next tool call — `get_metadata` against a real file — returned a full result. **This is the oracle rule from `tools/README.md` at the connector layer**: a self-report about a tool's state is not verification: an actual call is. Treat this specific banner as unreliable for this connector going forward; re-test rather than trust it.

**1 · Generative Plugins are now a full MCP-reachable family — absent from the 33-tool inventory entirely.** `list_generative_plugins`, `get_generative_plugin`, `create_generative_plugin`, `update_generative_plugin`. `tools/figma-method.md`'s "Adjacent 2026 surfaces" note already named Generative Plugins as a Config 2026 capability to "reach for by name" rather than hand-build — that note was correct in kind and is now correct in fact: the surface is callable, not just announced. **Untested this session** — schema-verified only, the same caveat this page already carries for `list_file_components_for_code_connect`.

**2 · Shaders were refactored, and the refactor is a capability gain, not a rename.** The 2026-08-25 pass recorded four kind-specific tools: `get_shader_effect`, `get_shader_fill`, `list_shader_effects`, `list_shader_fills` — read-only. The connector now exposes `list_shaders`, `get_shader`, `create_shader`, `update_shader`, `list_file_shaders` — a unified `kind: effect | fill` parameter replacing the four-way split, **plus `create_shader` and `update_shader`, which did not exist in any form last pass.** Shaders went from read-only to full CRUD in one interval. Both `create_shader` and `update_shader` declare a skill prerequisite (`figma-shaders`) in their own tool description, the same *"causes common, hard-to-debug failures if skipped"* shape already recorded for `figma-use`.

**3 · Code Connect gained a guided suggest-then-confirm flow, and it bears directly on this page's own blocked number.** `get_code_connect_suggestions` (AI-suggested node→component mappings, review-with-the-user, `excludeMappingPrompt` to get a lightweight list of what's unmapped) paired with `send_code_connect_mappings` (bulk-save the approved set). This page already records *"0 of 121 components mapped"* as the mission's blocked number and named `list_file_components_for_code_connect` as the tool that makes bulk mapping *tractable*; this pair is what makes it *guided* rather than hand-authored per component. **Availability is schema-verified only — nothing has been run against the real file yet, which is the next Tool Audit action, not a claim made here.**

**4 · `generate_figma_design` could not be found on this connector this session.** It was the primary "capture a live web page into Figma" tool, verified present 2026-08-25, and Figma's own current documentation (re-read this session) still lists it under Code to Design. **Absence from one session's tool list is not evidence of removal** — client-side registration can differ by surface, and this audit ran inside Claude Code, not the environment the 2026-08-25 pass used. Flagged rather than concluded: the next session that needs it should test directly rather than assume either way.

**5 · `whoami` works and is useful — and this page screens what it returned.** The call resolves handle, email and the full plan/seat list, which is exactly the kind of account-identifying detail `index.md`'s standing rule keeps out of this library (the same rule that keeps the product-surface audit unpublished). **Recorded here: the capability, not the values** — `whoami` is confirmed live and functional, and it is the tool the server itself names as the debugging step for access or rate-limit issues. A musician who needs the actual seat/plan facts for this Composer's account should call it fresh rather than read them off a page.

**6 · Weave — same state as 2026-08-25, re-verified rather than assumed carried forward.** `weave_list_tools` still returns the account-linking instruction; the family is present and still unprovisioned. Unchanged, and said so rather than silently reused from the last pass.

**7 · The two/three-connector story from the 2026-08-25 pass does not reproduce here, and that is marked open rather than resolved.** That pass described *"two MCP routes to Figma, not one"*; `tools/figma.md`'s router still lists a desktop server (7 tools, no parameters, `mcp__Figma__*`) as a separate connection, audit-blocked. **This session's tool list carries exactly one Figma connector — 37 tools, all under one namespace, none of them zero-parameter except `whoami`.** No desktop-shaped server was observed. **Not concluded to be gone** — this audit did not run from a surface that would necessarily see it (the 2026-08-25 finding of the second route came from switching Figma's own desktop-app Preference and restarting the client, which no instrument here can do from inside this session). `figma-mcp-desktop.md` keeps its own **unverified-this-session** state rather than being rewritten from an absence.

**Resolved the same day, and it is not what this point guessed.** `claude mcp list` on this host shows exactly one Figma entry — this remote connector — and `curl 127.0.0.1:3845` (the desktop server's documented local port) is unreachable from here because this session runs on the tower (`hostname` → `kornobis-srv`), not on the machine running Figma's desktop app. **Not an audit-blocked registration gap — a loopback port that was never going to be reachable from this host.** Full account in `figma-mcp-desktop.md`'s fifth pass, closed there as out of scope: this connector already covers what the estate needs.

## Fourth pass — 2026-10-24, documentation read, **not a live audit**

⚠️ **This pass could not run live and says so first.** The session that wrote it had no `fileKey` connector loaded: only the desktop-shaped tools (no parameters) were present, and the Figma plugin server needed authorisation that no instrument here can give. **So nothing below was called, counted or schema-read on the connector.** It is Figma's own *Tools and prompts* page, read 2026-10-24, set against the 37 recorded above. **The `Audited` line did not move, and the 30-day re-audit (due 2026-10-22) is still owed.**

**What the page documents: 41 tools plus one MCP prompt** (32 in the main index, 9 Weave). That is a count of what Figma *documents*; the number the connector *exposes* to a given client can differ (see point 4 of the third pass, where one documented tool was absent from a session's list).

| What the documentation shows | Against the recorded state |
|---|---|
| **Code layers:** `send_code_to_figma` imports a local project as a Make file or a code layer (remote only) | new since 2026-09-22 |
| **Image generation:** `generate_image` places a generated image in a file; **uses AI credits** (remote only) | new |
| **Asset and HTML tools:** `download_assets`, `upload_assets`, `html_to_figma` (remote only) | new |
| **Specs:** no dedicated tool — handled through `use_figma`, in open beta, on plans where Specs is turned on | new capability, no new tool |
| **Weave:** nine tools; `weave_find_model`, `weave_run_model`, `weave_get_model_run_output` added to the six recorded. Needs a paid standalone Weave account and Weave credits | three more than recorded |
| **Shaders:** the four kind-specific read tools are **marked deprecated** in favour of `list_shaders` / `get_shader` | confirms the 2026-09-22 refactor |
| **`create_design_system_rules`** is listed as an **MCP prompt**, not a tool | the pages above counted it as a tool, and the desktop server in this session still exposes it as one |
| **`generate_figma_design`** is documented again, "remote only; select clients only" | answers point 4 of the third pass: its absence may have been client registration, as that pass guessed |

**Two documentation changes beyond the tool list.** (1) The *Seats & rate limits* section above records a hard cap of **6 tool calls a month** for Starter plans and View or Collab seats, taken from the `mcp-server-guide` README in 2026-07. **Figma's current help page on the MCP server does not mention that cap**; it says writing to the canvas outside drafts needs a Full seat, is free during the beta and will become usage-based, and points to a separate *Plans, access, and permissions* article for rate limits. **The README was not re-read, so the 6-a-month figure is neither confirmed nor retired — treat it as unverified.** (2) The same page lists a **`figma-spec` skill** for reading, creating and updating Specs; writing needs the remote server and edit access to the file.

**Not established, and the reason this is not the re-audit:** which of the documented 41 the connector actually exposes, whether the 37 recorded were a subset of this list, and whether any of the new tools works. A documented tool is a claim by the vendor; the oracle rule from `tools/README.md` still wants a call. **Next, in order:** authorise the Figma plugin server in a session, count the live tools, and run one of the new ones (`send_code_to_figma` is the one that touches code layers).

## Fifth pass — 2026-10-24, live: the listing and one call (partial)

**The fourth pass above could not run live; this one did, in a later session the same day, and it supersedes that pass's "could not run" and its "live recount owed". It is partial on purpose:** the connector's tool listing was read and **one** tool was called (`whoami`). No other tool was run, so everything about what a new tool *does* stays schema-read.

**The connector is live and authenticated.** `whoami` returned a full result, which is the oracle (a call, not a banner). Account and plan values are not recorded here, per the standing rule on this page. **Two capability flags it returns are recorded, because they decide what can be tried:** it now carries a `code_layers_enabled` field (account-wide and per plan), and a per-plan `specs_enabled`. On the audited account `code_layers_enabled` was **false on every plan** that day, so code layers could not be exercised there even though the import tool exists; Specs was enabled on two of three plans. *This agrees with Figma's own wording that code layers roll out gradually.*

**The count: 42 tool names in this session's listing** (30 loaded, 12 deferred), against 37 recorded 2026-09-22 and 41 documented on 2026-10-24. The 37 were never listed whole, so a per-tool diff against them would be invented. **Against the documentation the difference is exact, and it is three tools:**

| Direction | Tool | Reading |
|---|---|---|
| documented, **not exposed** | `html_to_figma` | the documentation lists it as remote-only; this connector does not offer it. A documented tool is a claim, not a registration |
| exposed, **not documented** | `export_video` | recorded here since 2026-08-25; the documentation page omits it |
| exposed, **not documented** | `create_session` | new. See below |

**`create_session` changes the order of work.** The server's own instructions now say to call it **once per task, before the first read or edit, review-only work included**, as soon as the file key is known, and to pass the returned UUID as `sessionId` on every file tool for that task. Every file tool in the listing carries an optional `sessionId`. It is a record of the user's work, not a permission. **Schema- and instruction-read only: it was not called**, since no file task was running.

**Four resolutions of earlier open points**
- `generate_figma_design` (third pass, point 4: *not found, flagged not concluded*): **present on this connector.** The earlier absence was registration in that session, as that pass guessed.
- Weave: nine tools, matching the documentation, three more than the six recorded in 2026-08-25. **Not called, so link state is unknown this pass.**
- `send_code_to_figma` is exposed with a staged contract: ask with the destination only, build the archive it names, upload it, then call again within an hour with the arguments it returned unchanged. It requires loading the `figma-code-workflows` skill first. **Not run.**
- `create_new_file` now accepts `figspec` and `figmake` as editor types beside design, figjam and slides (schema-read).

**What this changes about #68.** That issue's premise is that the fileKey connector *refused* the user's identity, so from a personal Claude account it was unusable. **Today this connector authenticated** (`whoami` succeeded) in a session on a personal Claude account. How the Figma grant was made is not known from here, so this does not say the refusal was wrong when it happened; it says the premise is **not stable** and the page-JavaScript route should not be written up as the only write path.

**Still owed:** running one new tool end to end (`send_code_to_figma` is the code-layer one, and needs an account where the flag is true), and the Weave link state.

## Sixth pass — 2026-12-14, live: the listing and `whoami` (partial)

**Scope, stated first: wider than the fifth pass, still partial.** The tool listing was read, `whoami` was called, and later the same day a scratch file the Composer named took the probes listed under *Run later the same day*. Tools not named there are still schema-read, and the re-audit clock is only partly met.

**The connector is live and authenticated** — `whoami` returned a full result (the oracle: a call, not a banner). Identity and plan values are not recorded, per the standing rule. **The flags moved since 2026-10-24, and flags are a fact about the day they were read:** `code_layers_enabled` is **true on all three plans** (it was false on every plan on 2026-10-24), and `specs_enabled` is **true on all three** (it was true on two of three). Plan the next code-layer probe from this; the flag does not say whether an import will work.

**The listing:** the session was told **56** Figma tool names were available; a hand count of the names shown gives **55** (41 outside Weave, 14 Weave). The one-name gap is unreconciled, so a per-tool diff is accurate to about one name. Against the documentation list in the fourth pass:

| Direction | Names |
|---|---|
| in the listing, not in the 2026-10-24 documentation list | `create_branch`, `create_custom_skill`, `edit_custom_skill`, `generate_vector_illustration`, `get_comments`, `get_interaction_context`, `save_file_version`, `set_comment_resolved_state` |
| Weave: 14 against the nine recorded | new: `weave_build_workflow`, `weave_get_node_catalog`, `weave_get_workflow`, `weave_request_report`, `weave_search_workspace` |
| recorded earlier, **not in this listing** | `generate_figma_design`, `html_to_figma`, `create_design_system_rules`, `list_file_components_for_code_connect` |

**Read the last row as registration, not removal.** The same session saw the Figma server connect, disconnect and reconnect, and this page already recorded (third pass, point 4) that a documented tool can be absent from one session's list. Test a tool directly before concluding either way.

**Run later the same day, on a scratch file the Composer named (2026-12-14):** `create_session`, `get_metadata` (listed the file's one page, empty), nine `use_figma` calls (the ledger's second run in `tools/figma-method.md`) and `send_code_to_figma` once (`tools/figma-code-layers.md`). Every call returned. The scratch file was empty again afterward, except for the code layer the import created.

**Still owed:** the other tools new since 2026-10-24 (`create_branch`, `save_file_version`, `get_comments`, `generate_vector_illustration` and the rest of the table above); the Weave link state; a run of `use_figma` on a Starter-plan file that refuses annotation writes, to tell a file-level refusal from a plan-level one.

### Generative plugins — what the vendor skill rules out (reported 2026-09-30, issue #66)

*Read from Figma's `figma-generative-plugins` skill by another instance, **read and not used**; not reproduced here.* A plugin on that surface has **no authenticated network call**, **no change to its manifest** (`update_generative_plugin` cannot replace it), and **persistence limited to small preferences**. So a plugin that needs a user's token, or a large data file, **does not move to this surface as it is.** This bounds the *Practical consequence* on `figma-surface.md`: a standing tool in the Tools library is only as capable as those three limits allow.

### Verified live, 2026-09-22

| Claim | Result |
|---|---|
| Connector reachable | yes — a live `get_metadata` call succeeded, contradicting the session's own auth-status banner |
| Tool inventory | **37**, against 33 recorded 2026-08-25 |
| New family since | **Generative Plugins** (4 tools) — entirely absent last pass |
| Changed family since | **Shaders** — 4 read-only tools → 5 tools with unified `kind` param, now including create/update |
| New Code Connect flow | `get_code_connect_suggestions` + `send_code_connect_mappings` — AI-suggested, human-reviewed, bulk-saved |
| `generate_figma_design` | **not found** in this session's tool list — flagged, not concluded |
| `whoami` | works; account/plan values screened from this page per `index.md`'s standing rule |
| Weave | present, still unlinked — same state as 2026-08-25 |
| Second connector (desktop-shaped) | **not observed this session** — marked unverified rather than removed, see point 7 |
