---
type: Tool
title: "Tool: OpenProject"
description: "The planning surface above the issue tracker, read from its 18.0 documentation and not yet run: how a request authenticates, work-package types and parent and child links, versions as a roadmap, roles, which pull-request integrations exist, and the long list of what the documentation leaves open until a live account reads it"
status: draft
serves: [Product Owner, Agile Facilitator, Software Architect]
card: none
generated: { by: agent:ge-knowledgecenter, at: 2026-12-13T12:00:00+01:00 }
sources:
  - resource: https://www.openproject.org/docs/api/
    title: "OpenProject API overview, the 18.0 documentation, read on 2026-12-13"
  - resource: https://www.openproject.org/docs/api/endpoints/work-packages/
    title: "Work packages endpoint, first part read on 2026-12-13"
  - resource: https://www.openproject.org/docs/api/endpoints/versions/
    title: "Versions endpoint, first part read on 2026-12-13"
  - resource: https://www.openproject.org/docs/system-admin-guide/integrations/github-integration/
    title: "GitHub integration, read on 2026-12-13"
---

# Tool: OpenProject

Audited 2026-12-13 by User Researcher against https://www.openproject.org/docs/api/ (**partial and documentation only**: the 18.0 documentation was read through a read-only reader; nothing was called, written or installed; the work-package update section and the second half of two long endpoint pages were not readable; no account exists yet for a live reading).

Re-audit: 30 days — chosen short on purpose, not measured: this is a first reading of documentation only, and the live reading is the next audit

**Chair:** Product Owner — the planning lever above the issue tracker. Also serves the Agile Facilitator (routing a request to a level of work) and the Software Architect (a decision linked to the work it changes).

**Context7:** not resolved this session. The documentation was read at its own address instead.

## What it is for

A project-planning tool. It holds work at several levels, with versions that group work into a roadmap. The request behind this page is to use it as a planning layer above an issue tracker, which keeps only the work itself. That shape is the Composer's and is traced elsewhere. This page says what the product does, not whether that plan is right.

## Critical (read in the documentation, not run)

- **Product Owner** — A work package has a **type**. The documentation lists task, feature, bug, phase and milestone as examples. An administrator configures types under *Administration → Work packages → Types*. The same type can differ between projects.
- **Product Owner** — Work packages link as **parent and child**, and separately as **relations**. Relations are things like follows or blocks. The `parent` field is writable. `children` is read only. A parent's dates and estimates are derived from its children when scheduling is automatic.
- **Product Owner** — Release 18.0 added **type variants**: a variant can inherit its type's settings or be configured alone. Whether the hierarchy epic, story, task and sub-task can be modelled with types or variants is not read.
- **Product Owner** — A **version** groups work packages into one unit of delivery. Its fields are a name of at most 60 characters, a description, a start and an end date, a status and a sharing scope. The sharing scope runs from `none` (the defining project only) up to `system`. A work package points at versions through `targetVersions`.
- **Software Architect** — Creating a version is `POST /api/v3/versions`. The documentation says it returns **201** and needs the *Manage versions* permission.
- **Software Engineer** — Authentication has four routes: a session, an API token as a bearer header, basic authentication with the user name `apikey`, and OAuth 2. One endpoint refuses OAuth and needs the token header. **An administrator must enable API tokens first.** This came from a summary of the page, not a verbatim read.
- **Software Engineer** — `POST /api/v3/projects/{id}/work_packages` is **deprecated**. Use `/api/v3/workspaces/{id}/work_packages` instead.
- **Software Engineer** — An error body carries an `errorIdentifier` of the form `urn:openproject-org:api:v3:errors:<Name>` and a message. Identifiers seen: `InvalidRequestBody` and `PropertyConstraintViolation` (both 400), `MissingPermission` (403) and `NotFound` (404).
- **Software Engineer** — **A 404 may hide a refusal.** The versions page says a 404 is returned "even if a 403 might be more appropriate". A caller that reads 404 as "absent" can be wrong.

## Roles and tokens

- A role bundles permissions. A project role applies in one project, so a user can hold different roles in different projects. A global role is not tied to a project. An administrator has full access.
- A module must be enabled in a project before its permissions apply.
- **API access is not a permission.** No permission named for it appears in the roles page. It is governed by the setting that enables API tokens and by each user's own token. So an identity per instance means one user per instance, each with a token, and the token's reach is that user's roles.

## What links to code

- **GitHub:** a work-package address in a pull-request description or comment links them, as does a reference written `OP#87`. The page lists pull requests and their check state, **not issues**. It needs a webhook to a path on the OpenProject instance. **Without a secret, the page warns requests are accepted unsigned.**
- **GitLab:** merge requests, issues, branches and commits, by the same `OP#` reference.
- **Gitea and Forgejo:** **no page read mentions either.** No site search was run. The absence is of the pages read.
- **A link to an arbitrary external issue address** was not found on any page read.

## Not read, and it decides the next step

This is the list a live reading with an account must close. It is also the lesson of the kanban tool audited before: **an acknowledged write is not a performed write.**

| Open question | Why it matters |
|---|---|
| Which status a create returns, and which an update returns | The create status is unconfirmed: one summary said 200 and another said that belonged elsewhere. |
| Whether an update without the current `lockVersion` is refused, and with which status | The field is read only and documented as optimistic locking. The conflict status is unread. |
| Whether 409 and 422 occur | Neither appears on any page read. |
| Whether a write is visible when read back | The only proof a write happened. Re-read it. |
| Which types the installed instance has | An administrator sets them per instance. |
| Rate limits | No statement on any page read. |
| Whether `version` is deprecated beside `targetVersions` | One summary said so. The verbatim text did not. |
| The status values of a version | The write schema lists `open`, `locked`, `closed`. The property table lists `open`, `finished`, `closed`. They disagree. |
| The Library's own token | Its request is open with the tower. |

## Known issues

**Not read.** The project's issue tracker and its Stack Overflow tag were not opened. This page's friction class is therefore not named. An empty reading is a finding: the next audit should open both and say which class a row came from.

## Limits — where this instrument stops

- **The documentation was read through a summarising reader.** Parts of the intro and of two endpoint pages reached this page as summaries. Those points are marked.
- **Nothing was called.** Every statement is the documentation's, none is a measurement.
- **Enterprise-only features** are named in places (automatic subjects). The integration pages do not say whether they are. Whether the installed edition has them is unread.

## Recommended (Composer to accept or decline)

- **Product Owner** — a first live reading with the account. First read the instance's types. Then create one scratch work package and read it back. Then update it with and without `lockVersion`, and try a child under a parent. Delete the scratch work. Status: proposed.
- **Product Owner** — model the hierarchy with the scope-cut shape (`method/scope-cut.md`) once the types are read. Status: proposed.
