---
type: Tool
title: "Tool: Forgejo"
description: "The forge an orchestra records on: correct HTTP semantics where the kanban surface has none, bidirectional issue dependencies, boards absent from the API entirely, and issues an agent can create and never delete"
status: draft
serves: [Software Engineer, Software Architect, Product Owner, Agile Facilitator, User Researcher]
generated: { by: agent:ge-knowledgecenter, at: 2026-09-06T09:35:00+02:00 }
sources:
  - resource: https://github.com/L0ngh0st/GE-KnowledgeCenter/issues/36
    title: "Tool Audit: Forgejo — the full audit this page comments on"
  - resource: https://codeberg.org/forgejo/forgejo
    title: "Forgejo"
  - resource: https://codeberg.org/forgejo/forgejo/pulls/6267
    title: "Sub-issues pull request, closed unmerged"
  - resource: https://codeberg.org/forgejo/forgejo/releases
    title: "Releases of Forgejo, first-party: the major releases and their dates, read 2026-12-07 and 2026-12-25 through the Codeberg API"
card: none
---

# Tool: Forgejo

Audited 2026-12-25 by User Researcher against https://codeberg.org/forgejo/forgejo/releases (re-audit, partial, see the section *Re-audit 2026-12-25* below; **first pass 2026-09-05**).

*First pass: audited 2026-09-05 by the Worker against a live self-hosted instance reporting
`16.0.3+gitea-1.22.0`, authenticated as a dedicated **non-admin** account with a scoped token
(`write:issue` + `read:repository`) at Write level on one repository.*

**Routes were read from the instance's own served `swagger.v1.json`, not from published
documentation** — after the Wekan audit found a shipped spec listing routes that do not exist, **the
served spec is the only one worth trusting**, and it is per-version by construction. That correction
travelled from one audit to the next inside a session, and it is the reusable half of both.

Re-audit: 91 days — **measured, major-release cadence** (n=4 intervals between the `x.0.0` releases of Forgejo, which numbers each quarterly release as a major; Codeberg release dates read 2026-12-07 and again 2026-12-25: 91 · 91 · 91 · 91). Patch releases are frequent and the API is version-stable by design, so the clock follows the quarterly majors; the earlier line, 60 days, was set between a patch clock and a major clock (observed patch intervals of 5, 9 and 21 days in 2026-09).

**Companion:** `tools/git.md` covers the substrate. This page covers the **forge** — the parts that
are not git.

**The audit is the article; this page is the comment.** Route tables, the friction corpus and the
client survey are in [issue #36](https://github.com/L0ngh0st/GE-KnowledgeCenter/issues/36).

## Re-audit 2026-12-25 (partial)

The instance was upgraded across a major, so the page was read again before its clock ran out. Read
live on the same forge: the served version, three status codes and the served spec
(`/swagger.v1.json`, 331 routes). Releases and the notes of 17.0.0 and 17.0.5 read from Codeberg.
**Not re-probed:** the 403, dependency removal, closing by keyword, and whether this account may
delete an issue.

| What the page said | Now, 2026-12-25 |
|---|---|
| The instance reports `16.0.5+gitea-1.22.0`, two patches and one major behind | **`17.0.4+gitea-1.22.0`**. **`v17.0.5` (2026-12-23) carries security fixes the instance does not have yet**; updating is the tower's call |
| 404 for a route or repository that does not exist, 401 for a malformed token | **All reproduce** |
| No route for `project`, `board`, `kanban` | **Still none** of 331 |
| No parent or child route | **Still none**: the `sub` routes are subscriptions |
| One dependencies route with `get`, `post`, `delete` | **Unchanged**, and the reverse direction has its own `/blocks` route with the same three |
| The spec lists `delete` on an issue | **Still listed**; not used |

**Since, 2026-12-30:** the instance reports `17.0.5+gitea-1.22.0`, so the security fixes named above are
installed. Only the version string was read again.

**From the 17.0.0 notes, for anyone writing pages the forge renders:** a link starting with `/` now
resolves from the repository root, and content in a folder needs `./` to resolve from that folder.
Only the first part of those notes was read.

## Re-audit 2026-12-07 (partial)

**Partial, and dated as such.** Read live on 2026-12-07 against **the Library's own forge** (the account has write on one repository and read elsewhere): the served version, three status codes, and the served spec (`/swagger.v1.json`, 326 routes). Releases read from the Codeberg API. **Not re-probed:** the 403 for a repository outside the token's scope, dependency removal (it needs a write), and whether this account may delete an issue (destructive).

| Claim of 2026-09-05 | Now, 2026-12-07 |
|---|---|
| The instance reports `16.0.3+gitea-1.22.0` | **`16.0.5+gitea-1.22.0`**. Forgejo has since shipped **`v17.0.0` (2026-10-15)** and the 16 line has reached `16.0.7` (2026-10-26): **this instance is two patches and one major behind**; updating it is the tower's call |
| A route that does not exist answers 404; a malformed token 401; a repository that does not exist 404 | **All three reproduce** (404, 401, 404). The 403 was not re-probed |
| Kanban does not exist in the API: zero routes for `project`, `board`, `kanban` | **Still zero** of 326 routes |
| No sub-issues: no parent or child route | **Still none**: the only route containing `sub` is for subscriptions |
| Dependencies are writable and bidirectional | The spec still has one dependencies route with `get`, `post` and `delete`; the `201` on removal was **not re-tested** |
| An agent can create an issue it can never delete | **The served spec lists a `delete` method on `/repos/{owner}/{repo}/issues/{index}`.** Whether this account may use it was not probed; the claim is about what the account is allowed, and it is **not re-verified** |
| A closing word beside `#N` closes the issue | **Seen again on 2026-12-02:** a pull request body that said *Closes #265* closed #265 when merged. The keyword family was not re-fetched |
| Milestones and labels are writable | **Seen in use this month:** a milestone was created and issues assigned to it through the API |

**The clock changes with the measurement.** Forgejo releases a major every quarter, at 91 days exactly four times running (2025-10-16, 2026-01-15, 2026-04-16, 2026-07-16, 2026-10-15), so the page follows that cadence and not the patches.

## Context7

**Not resolved** — unreachable from the audit surface. `UNVERIFIED`. The instance's own served spec
answers *where and how* in the meantime, and is the route the audit used.

## Critical — hold these before the first call

**Re-read 2026-12-25, see the re-audit sections above.** Items 2 and 6 were read again that day, 1 and 4 only in part, without the 403 or a removal (8 was last seen on 2026-12-02); item 3 (an agent can never delete an issue) is **not re-verified**, since the served spec lists a delete route.

### 1. HTTP semantics are correct, which is the finding

| Request | Status |
|---|---|
| route that does not exist | **404** |
| malformed token | **401** |
| repository outside the token's scope | **403** |
| repository that does not exist | **404** |

**Neither this audit nor the Wekan one establishes on its own that correct status codes are worth
checking. The pair does** — one surface demonstrates what their absence costs, and the answer is that
a client cannot tell success from failure at all.

⚠️ **One code stays ambiguous:** a **private repository the token cannot see** is indistinguishable
from one that does not exist. Correct behaviour, and a trap already met once on this estate.

### 2. Kanban does not exist in this API

`grep` over the served spec for `project`, `board`, `kanban`: **zero routes.** Forgejo's Projects are
a **UI-only feature**, and note cards were never implemented — every card on a board *is* an issue.

**Consequence, and it is an architecture rather than a gap:** any kanban an orchestra participates in
lives somewhere else, and the two surfaces are joined **one way** rather than synchronised.

### 3. ⚠️ An agent can create an issue it can never delete

**Issue creation is irreversible for the orchestra.** Closing is the only retraction available.

That single fact should shape how an instance files: an issue opened in error is a permanent row that
can only be closed with its reason — which is, at least, the same discipline this estate already
applies to retiring a page.

### 4. Dependencies work, and are bidirectional

Real, writable, and readable from both ends — which is what makes an issue graph possible here and
not on the kanban surface.

⚠️ **`DELETE` on a dependency returns `201 Created`.** The removal genuinely happens; the code is
simply wrong. **Read it back rather than reading the status.**

### 5. Milestones and labels are fully writable — so an Epic layer is buildable

⚠️ **A milestone belongs to one repository, so an epic cannot span repositories. A dependency can.**
That asymmetry decides how cross-repo work is modelled: dependencies across, milestones within.

### 6. No sub-issues

No parent/child route in the served spec. The pull request that would have added them was **closed
unmerged** — *"good code but it has not seen any activity in a long time."*

### 7. The version string names the parent, and that is load-bearing

`16.0.3+gitea-1.22.0`, the first-pass reading, states which upstream applies. **Applicability is not a guess here: the product
tells you**, which is what makes the parent project's issue corpus readable as evidence rather than
as an analogy.

### 8. ⚠️ A closing word next to `#N` closes the issue, including in a sentence that says it does not

A commit message or PR body that puts a closing keyword (the *close*, *fix* and *resolve* family, in
any tense) in front of an issue reference closes that issue when the change lands. **The parser
reads the keyword and the number, not the sentence.** *"This does not close #13"* closes #13.

**Observed three times in one instance's log** (agile-watcher, 2026-09-07 to 09-12: #18, #42 and #78
at once, then #13 twice, from a PR body and then a commit), and never caught before the close. Found
by the #171 backlog reading, 2026-09-29. The keyword family is upstream's documented behaviour, and
it was not re-fetched for this line. GitHub behaves the same way.

**So, when a text must mention an issue it does not close, keep the number away from the verb:**
*"#13 stays open"*, or *"see #13"*. And after a merge, read the issue's state back, rather than
assuming it is unchanged.

## Limits — where this instrument stops

| Limit | Class |
|---|---|
| No board, card or project route at all | **tool** |
| An issue, once created, cannot be deleted by an agent | **tool** |
| A milestone cannot span repositories | **tool** |
| `DELETE` returning `201` on dependencies | **tool**, cosmetic, but it defeats a status check |
| Private-and-invisible reads the same as absent | **tool**, and correct |
| Trusting a shipped spec over the served one | **reasoning** — the mistake that produced the rule above |

**What it is good for:** the record. Issues, milestones, labels and dependencies are writable,
readable and honest about their own failures — which is exactly what the argument needs and what a
board cannot give.
