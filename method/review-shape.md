---
type: Method
title: "The review shape — contributing causes and no person, one action with an owner, and every ruling with its trace (Agile Auditor)"
description: "The review shape — contributing causes and no person, one action with an owner, and every ruling with its trace, written for the Agile Auditor from passages of its sources, with the checks a script can run, what no script can say, and what a first trial on this library's own material found or why none was possible"
status: draft
serves: [Agile Auditor, Reliability Engineer]
card: none
generated: { by: agent:ge-knowledgecenter, at: 2026-12-11T18:00:00+01:00 }
sources:
  - resource: https://postmortems.pagerduty.com/culture/blameless/
    title: "PagerDuty, the blameless postmortem, passages read on 2026-12-11"
---

# The review shape

Audited 2026-12-11 by User Researcher against https://postmortems.pagerduty.com/culture/blameless/ (**partial**: passages found by search and read, not whole documents; nothing installed).

Re-audit: 90 days — default, not measured

Written 2026-12-11 on the Composer's order to finish the chairs unattended, for the Agile Auditor. **A proposal; the sketch in `method/work-organisation-by-chair.md` is replaced for this chair.**

## The shape

A **blameless review** keeps the analysis on systems and not individuals: blaming a careless person discourages the sharing needed to prevent the next failure. A finding is reported as **pattern, count, one action** (`method/agile_auditor_catalog.md`). A ruling carries its trace (`method/tracing-a-ruling.md`).

## What a script can check

| Check | Fails or warns |
|---|---|
| A review names contributing causes | fails |
| A review names a person as the cause | warns: **a script finds names, not blame** |
| Each action has an owner | fails |
| Each ruling ends in an address or *untraced* | fails |

**What no script can say:** whether a pattern is real, and whether the action closes it. **A check that fails on honest work is changed or removed.**

## First trial

**This library, 2026-12-11:** of **61 rulings** written as a parenthesis with the Composer's name and a date, **45 end in an address or `untraced` and 16 do not.** The Workshop's gate checks only newly added lines, so older ones were never held to it.

## Second trial, 2026-12-14: a real review of a refused publish

**The item.** On 2026-12-12 the publish command refused a merge that had already landed. It refused because the outside-claims check found two changed pages with no clock.

**Contributing causes, none of them a person.**

- **The gate reads only the changed pages.** A page that changes pays any debt it has. The two pages had never been given a clock.
- **The merge came before the check.** The four gates were run and quoted. The outside-claims check is a fifth, run by the publish command, and it was not in that list.
- **The debt was invisible until touched.** The library lists 42 undeclared pages as debt. A page is refused only when a change lands on it.

**One action, with an owner.** Run `node scripts/outside_claims.mjs --repo <library> --range origin/main..HEAD` before opening a pull request. Owner: the Library instance. It has been done on every pull request since, and it caught two overdue tool pages on 2026-12-13 before they could block a publish.

**The four checks.** Causes are named: pass. No person is named as the cause: pass. The action has an owner: pass. No ruling is recorded in this review, so the fourth does not apply.

**What the trial says about the shape.** The checks pass on honest work and this was a small review. **The owner here is an instance, not a person.** The shape's wording does not cover that. It should say *a named owner, person or instance*.

**The cost was low.** One extra pull request and one extra publish. Nothing was lost.
