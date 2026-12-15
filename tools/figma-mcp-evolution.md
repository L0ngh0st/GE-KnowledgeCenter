---
type: Tool
title: "Tool: Figma MCP — how the server grew, 2026-07 to 2026-12"
description: "The Figma MCP server as a timeline: 27 tools in July 2026, 33, 37, 41–42, then 55–56 names on 2026-12-14, with what each step added (shaders, motion, generative plugins, code layers, Specs, custom skills, Weave), what stayed beta, what Figma's own pages do and do not date, and a tool-by-tool table of what was run, read only, or never run on one scratch file on 2026-12-14"
status: draft
claim_level: run
card: tools/figma.md
serves: [UX Designer, Design Engineer]
generated: { by: agent:ge-knowledgecenter, at: 2026-12-14T19:00:00+01:00 }
sources:
  - resource: https://developers.figma.com/docs/figma-mcp-server/tools-and-prompts/
    title: "Figma MCP server — tools and prompts — first-party, read in full 2026-12-14; carries no date and no changelog"
  - resource: https://help.figma.com/hc/en-us/articles/32132100833559-Guide-to-the-Figma-MCP-server
    title: "Get started with the Figma MCP server — first-party, read in full 2026-12-14; no date, no change history"
  - resource: https://www.figma.com/release-notes/
    title: "Figma release notes — first-party; only the newest eight of 58 entries were reachable on 2026-12-14 (19 Nov to 10 Dec 2026)"
---

# Tool: Figma MCP — how the server grew

Audited 2026-12-14 by User Researcher against https://developers.figma.com/docs/figma-mcp-server/tools-and-prompts/ (**partial**: the live tool listing and one scratch file; the earlier steps are copied from this library's own pages, not re-run).

Re-audit: 30 days — inherits the Figma clock. Every count below comes from a page of this library or from a call made on 2026-12-14; the earlier steps are copied from those pages, not re-run.

## What Figma dates, and what it does not

Figma's tools page, help page and the reachable release notes **do not date any tool being added, renamed or removed**. The only MCP-tagged release note in the reachable window is 10 December 2026 (prototyping: external agents can create, read and edit wired prototypes). So this timeline's dates are **the dates this library audited the live tool listing**, not the dates Figma shipped. A tool first seen on an audit date may be older.

## Timeline (live tool listings, as audited here)

| Audit date | Names | What the step added |
|---|---|---|
| 2026-07-04 | 27 | the first remote listing recorded |
| 2026-08-25 | 33 | shaders, motion, video, FigJam and diagram tools, skills, the first Weave tools |
| 2026-09-22 | 37 | Generative Plugins family; shaders unified as list/get/create/update; Code Connect suggest/confirm; 6 then 8 Figma skills |
| 2026-10-24 | 41 documented, 42 live | code layers (`send_code_to_figma`), `generate_image`, asset tools, Specs reached through `use_figma`, nine Weave tools, `create_session` |
| 2026-12-14 | 55 hand-counted, 56 announced | custom skills (create, edit), Weave workflow tools, `get_interaction_context`, `get_figma_skill`; skills index at 23 (18 Figma-provided, 5 account-custom) |

The one-name gap between 55 and 56 was not reconciled. Figma's tools page documents 48 tools plus one MCP prompt (20 read, 19 write, 9 Weave), so its list is not the live list either; the page also names `generate_figma_design`, `html_to_figma` and `create_design_system_rules`, which the live listing of 2026-12-14 did not carry.

## Beta and gating, as stated

- **Code layers:** open beta (help page). `whoami` flagged `code_layers_enabled` true on all three plans on 2026-12-14, false on 2026-10-24.
- **Specs:** open beta, "only available on plans where Specs is turned on"; `specs_enabled` true on all three plans (two of three before).
- **Weave:** needs a paid standalone Weave account; the three Weave read tools answered "account not linked" here.
- **The server itself:** no page states beta or GA.
- **Limits stated:** Starter plans and View or Collab seats get up to 20 tool calls a month; `create_branch` only on Organization and Enterprise plans; `export_video` capped at 30 fps and 1920 × 1080 on Starter, drafts or View seats; image generation spends Figma AI credits; Weave runs spend Weave credits.

## Code layers, observed 2026-12-14

- One six-kilobyte static HTML page went through the staged `send_code_to_figma` contract and was accepted as node type `CODE_INSTANCE`; the tool reported the preview as not verified. Credit balance was not read.
- The import **scaffolded a Vite, React, Tailwind project around the page** (package manifest, a long Figma-generated Vite config, the original `index.html` unchanged).
- An agent **can read that source**: `get_design_context` on the node returns resource links to the files, readable as MCP resources. The Plugin API shows none of it (24 own keys; `codeSource`, `files`, `url`, `children` absent).
- `get_screenshot` on the node fails: the canvas preview is not refreshed by `send_code_to_figma`; the error points at playing the layer in Figma or at a `send_prompt` tool that is not in the live listing.
- `get_metadata` shows the node as `code-instance`; `get_variable_defs`, `get_code_connect_map`, `get_interaction_context` and `get_motion_context` return empty or null for it; `get_context_for_code_connect` rejects it as not a component.

## Tool-by-tool, one scratch file, 2026-12-14

| Status | Tools |
|---|---|
| **Ran, worked** | `create_session`, `whoami`, `use_figma` (read and write), `send_code_to_figma`, `get_design_context`, `get_metadata`, `get_variable_defs`, `get_code_connect_map`, `get_code_connect_suggestions`, `get_motion_context`, `get_interaction_context`, `get_comments`, `get_libraries`, `search_design_system`, `list_shaders`, `list_file_shaders`, `list_generative_plugins`, `get_figma_skill`, `save_file_version`, `create_branch`, `download_assets`, `upload_assets`, `generate_diagram`, `create_shader`, `get_shader`, `update_shader` (metadata only), `create_generative_plugin`, `get_generative_plugin`, `update_generative_plugin` (metadata only) |
| **Ran, refused as designed** | `get_screenshot` on a code layer; `get_context_for_code_connect` on a non-component; the three Weave read tools (account not linked) |
| **Never run** | `generate_image`, `generate_vector_illustration` (spend credits); `create_custom_skill`, `edit_custom_skill` (account-wide, preview not yet approved); `export_video`, `set_comment_resolved_state`, `send_code_connect_mappings`, `add_code_connect_map`, `get_figjam`, `create_new_file`, `send_feedback`, `weave_run_*` and the other Weave write tools |

What the new runs showed:

- `save_file_version` returned a version id; `create_branch` returned a branch key and URL (the scratch file sits on an Organization plan).
- The asset round trip works: `download_assets` on the code layer returned a 1512 × 982 PNG export plus two raw image hashes; `upload_assets` handed out a single-use upload URL, the PNG went back by multipart POST, and a new frame holding it appeared on the page (`placedOnNodeId`).
- `generate_diagram` without a `fileKey` created its own FigJam board and returned a claim link and a thumbnail link (both short-lived); the skill says not to call `create_new_file` first.
- `create_shader` returns the id, version and type at once and starts as a working gradient fill scaffold; `get_shader` with `includeSource` returned the scaffold (`main.ts` plus a fixed `features.json`). A metadata-only `update_shader` and `update_generative_plugin` each produced a new version without a source file. The plugin scaffold draws a rectangle through a property panel and carries a manifest the update tool cannot replace.
- The test shader and plugin are named `zz-audit`, sit in the personal plan, and **no tool in the listing deletes them**.

## Still owed

Rule 28.1/28.2 (REST token), the preview of the imported layer (needs a browser on the file), the Weave link, the credit-spending tools, the custom-skill pair, and the desktop server (needs a session on the Composer's machine).
