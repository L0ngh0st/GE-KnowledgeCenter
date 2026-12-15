---
type: Tool
title: "Tool: OpenProject"
description: "The planning surface above the issue tracker, read from its 18.0 documentation and by a read-only live account: how a request authenticates, work-package types and parent and child links, versions as a roadmap, roles, which pull-request integrations exist, and what only a write can settle"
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

Audited 2026-12-14 by User Researcher against https://www.openproject.org/docs/api/, checked on a live instance (**partial, read only**: one non-admin account with a read role in one project; nothing was created, updated or deleted; the roadmap, write behaviour and rate limits were not measured).

Audited 2026-12-15 by User Researcher against https://www.openproject.org/docs/api/, checked by writes in a private throwaway project (**partial**: one project, one account, one pass; the roadmap writes, rate limits and a real-size run were not measured).

Re-audit: 30 days — chosen short on purpose, not measured: a first write pass in one scratch project is thin, and the next audit repeats it

**Chair:** Product Owner — the planning lever above the issue tracker. Also serves the Agile Facilitator (routing a request to a level of work) and the Software Architect (a decision linked to the work it changes).

**Context7:** not resolved this session. The documentation was read at its own address instead.

## What it is for

A project-planning tool. It holds work at several levels, with versions that group work into a roadmap. The request behind this page is to use it as a planning layer above an issue tracker, which keeps only the work itself. That shape is the Composer's and is traced elsewhere. This page says what the product does, not whether that plan is right.

## Critical (read in the documentation, not run)

- **Product Owner** — A work package has a **type**. The documentation lists task, feature, bug, phase and milestone as examples. An administrator configures types under *Administration → Work packages → Types*. The same type can differ between projects.
- **Product Owner** — Work packages link as **parent and child**, and separately as **relations**. Relations are things like follows or blocks. The `parent` field is writable. `children` is read only. A parent's dates and estimates are derived from its children when scheduling is automatic.
- **Product Owner** — Release 18.0 added **type variants**: a variant can inherit its type's settings or be configured alone. Whether variants are needed is not read: the live instance already has the types Epic and User story (see the live reading below).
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
| ~~Which status a create returns, and which an update returns~~ | **Measured 2026-12-15:** a create returned 201, an update with the current `lockVersion` returned 200. |
| ~~Whether an update without the current `lockVersion` is refused~~ | **Measured 2026-12-15:** refused with 409 and `UpdateConflict`, and so is an update with a stale `lockVersion`. |
| ~~Whether 409 and 422 occur~~ | **Measured 2026-12-15:** both occur. 422 came from a type not enabled in the project. |
| ~~Whether a write is visible when read back~~ | **Measured 2026-12-15:** each create and update was read back and matched. The proof is still the read back. |
| ~~Which types the installed instance has~~ | **Read 2026-12-14:** seven, listed in the live reading below. |
| Rate limits | No statement on any page read. No response carried a rate-limit header, in about 20 requests. A limit was not tested. |
| ~~Whether `version` is deprecated beside `targetVersions`~~ | **Reported by the Workshop, not reproduced:** `version` is silently dropped on write. `targetVersions` works. |
| The status values of a version | The write schema lists `open`, `locked`, `closed`. The property table lists `open`, `finished`, `closed`. They disagree. The four live versions all read `open`, so the disagreement is unsettled. |
| ~~The Library's own token~~ | **Read 2026-12-14:** it exists and authenticates. |

## Read live, 2026-12-14 (read only, on the tower's instance)

**Measured here, with a non-admin account holding a read role in one project:**

- **The account authenticates** with basic authentication, user name `apikey` and the token as the password. It reads as active and not an administrator.
- **It sees three projects**, one of them the estate's own, which carries ten work packages. All ten are of type Epic, status "Nouveau", and each targets version 2.0 through `targetVersions`. The `version` link is empty on all ten.
- **Types and statuses are labelled in French**, by the server language: seven types (Tâche, Étape, Récapitulatif, Fonctionnalité, Epic, User story, Bug) and fourteen statuses, from "Nouveau" to "Clôturé", plus "En attente" and "Rejeté". **A rule or a script must match the French names, or read the identifiers.**
- **Four versions exist, all `open` with sharing `none`.** Two are named 2.0, one in each of two projects, so a version name alone does not identify one.
- **A read role stops short of the roles list and of a work-package form**: both returned 403. An empty create request was also refused with 403 and `MissingPermission`, which is the identifier the documentation lists. **The refusal is the evidence the account cannot write.**
- **The root document gave no core version**, so the release is not read from it. One response carried no rate-limit header.

**Reported by the Workshop, measured on the same instance, not reproduced here** (peer message, 2026-12-14):

- A new work package that carries `_links.version` is answered 201 and the field is **silently dropped**. The field that works is `_links.targetVersions`, a list, on create and on update with `lockVersion`. It was caught only because every write was read back.
- A project created directly in the database has **no work-package types enabled**, so every create returns 422 `PropertyConstraintViolation` until an administrator enables types. The API cannot enable them.

## Written live, 2026-12-15 (a throwaway project, on the tower's instance)

**Measured here.** The account was made administrator of one private project created for the test, with two types enabled, Task and Epic. Each write below was read back. Everything made was deleted.

- **Create** returned **201**, with `lockVersion` 0, status "Nouveau" and the type asked for. The path used was `/workspaces/{id}/work_packages`, the one the documentation names. The deprecated project path was not tried.
- **Update** needs the current `lockVersion`. Without it the answer was **409** `UpdateConflict`. With it the answer was **200** and `lockVersion` went from 0 to 1. A second update with the old value was **409** again, and the read back showed only the first change.
- **A child** made with a `parent` link was created with **201**. The parent's `children` link then listed it, read only, as the documentation says.
- **A type not enabled in the project** was refused with **422** `PropertyConstraintViolation`. This reproduces the Workshop's second finding in its visible form.
- **Delete** returned **204**, and a read afterwards returned **404**. Only the project administrator role could delete.
- **A create carrying a `version` link** was answered **201**. I did not read it back before deleting it, so **I did not see the field dropped**. The Workshop's first finding stays reported, not reproduced. The version I pointed at belongs to the estate project, which this account may only read. The test work package was deleted at once.
- **No rate-limit header** appeared on any response.

## Known issues

**Not read.** The project's issue tracker and its Stack Overflow tag were not opened. This page's friction class is therefore not named. An empty reading is a finding: the next audit should open both and say which class a row came from.

## Limits — where this instrument stops

- **The documentation was read through a summarising reader.** Parts of the intro and of two endpoint pages reached this page as summaries. Those points are marked.
- **Nothing was called.** Every statement is the documentation's, none is a measurement.
- **Enterprise-only features** are named in places (automatic subjects). The integration pages do not say whether they are. Whether the installed edition has them is unread.

## Recommended (Composer to accept or decline)

- **Product Owner** — repeat the `version` write and read it back before deleting, to settle whether the field is dropped. Status: proposed.
- **Product Owner** — model the hierarchy with the scope-cut shape (`method/scope-cut.md`). The types Epic and User story already exist. Status: proposed.
