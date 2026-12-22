---
type: Method
title: "Page size on first read: what the Library measures, what no surface has yet been measured to cut, and the budget it will not set until one is"
description: "The index grew from 78,136 to 94,385 bytes in seventeen days, and the Quick page reader, the open case, is untested on it. This page records the sizes, states that no cut point is measured, and proposes a budget set from a measured cut and a warning check, not a guessed number"
status: draft
serves: [Software Architect, Reliability Engineer, Agile Facilitator]
card: none
generated: { by: agent:ge-knowledgecenter, at: 2026-12-20T14:30:00+01:00 }
sources:
  - resource: https://github.com/jkornobis/GE-KnowledgeCenter/blob/main/manifest.json
    title: "The manifest: per page, bytes, characters, lines, the last 48 characters and sha256, read on 2026-12-20"
  - resource: https://github.com/jkornobis/GE-KnowledgeCenter/blob/main/method/what-a-ge-loses-on-a-surface.md
    title: "What a GE loses on each kind of surface, the Library page the reader contract relies on"
  - resource: https://git.jkosvr.fr/jkornobis/GE-Workshop/issues/445
    title: "GE-Workshop#445, the card that names the Quick page reader on the index as the open case, read on 2026-12-20"
---

# Page size on first read

Audited 2026-12-20, `index.md` re-measured 2026-12-22, against https://github.com/jkornobis/GE-KnowledgeCenter/blob/main/manifest.json (**partial**: the sizes were read from the manifest and checked with `wc -c`; no surface was run against them; the 2026-12-05 figure is quoted from the Workshop's card, not re-measured).

Re-audit: 30 days — chosen short on purpose: the index grows with every merged page, and the one measurement this page waits for has not been made.

## Why it matters

A session that cannot run a shell reads a page through a reader that may cut it. The Library proves a page arrived whole with the manifest, which holds the length and the tail of each page. That proof works only if the reader reaches the page at all.

The first page a surface reaches is the one it cannot skip. `index.md` line 84 says: "This index remains the only route into the library". If that holds, a cut index would hide every page below the cut.

## What is measured

Sizes in bytes. `index.md` is measured at head 6d47ef2 on 2026-12-22, once this page's own row was added; the other rows are from `manifest.json` on 2026-12-20.

| Page | Bytes | Why listed |
|---|---|---|
| `index.md` | 94,385 | The index says it is the only route in |
| `mandalas/border-chairs-protocols.md` | 76,881 | Large; a map |
| `tools/figma-method.md` | 56,631 | Large; a tool page |
| `principles/core-principles.md` | 52,842 | Large; a principles page |
| `mandalas/border-protocols-principles.md` | 51,379 | Large; a map |
| `start.md` | 14,569 | The routing card the detection step fetches |

On 2026-12-05 the index was 78,136 bytes, the figure on the Workshop's card GE-Workshop#445, which calls the Quick page reader on the index the open case. It is 16,249 bytes larger at head 6d47ef2, 20.8 per cent more in seventeen days.

## What is not measured

**The size at which any surface cuts a page.** The Workshop's card says the Quick page reader is the open case and that its test on `index.md` is the Composer's hand step. No surface has been run against these sizes. A budget set now would be a guess.

## The rule proposed, not set

1. **No byte threshold is written until one is measured.** A threshold from a guess is the kind of number this library marks as unsourced.
2. **The measurement is one hand step.** Read `index.md` on the Quick surface and report where the text stops. The smallest stop seen on any surface becomes the first read budget, with a margin the Composer rules.
3. **Once there is a budget, a check reports pages over it as warnings, never as failures.** Warnings stay warnings in the gate (Composer, 2026-12-12, card #364, ADR-421, GE-KnowledgeCenter#413), so a page over budget reads as a recommendation.
4. **The detection step probes the index, not only the card.** `start.md` is fourteen kilobytes, and a surface that reads it whole can still cut the index.

## What this does not do

It does not split or shrink the index. That changes how every instance reaches a page, and it is the Composer's and the Workshop's call. It sets no threshold, builds no check, and changes no gate or script.

## Recommended (Composer to accept or decline)

- **Composer** — run the Quick reader against `index.md` and report where it stops. Status: proposed.
- **Software Architect** — once a cut point is known, set the budget and the margin with the Composer. Status: proposed.
- **Workshop** — rule whether the detection step should probe the index as well as the card, which changes the floor's text. Status: proposed.
- **Reliability Engineer** — own the warning check's proof line, so a page past budget cannot go unseen. Status: proposed.
- **Agile Facilitator** — carry the hand step to the Composer and the ruling to the Workshop. Status: proposed.
- **Software Engineer** — add the warning check to `check_okf.mjs` after the budget exists, through an open PR for a strong read. Status: proposed.
