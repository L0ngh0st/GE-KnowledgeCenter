---
type: Method
title: "The research shape — an objective tied to a decision, one note per observation, and no finding without its evidence (User Researcher)"
description: "The research shape — an objective tied to a decision, one note per observation, and no finding without its evidence, written for the User Researcher from passages of its sources, with the checks a script can run, what no script can say, and what a first trial on this library's own material found or why none was possible"
status: draft
serves: [User Researcher, Product Owner, UX Designer]
card: none
generated: { by: agent:ge-knowledgecenter, at: 2026-12-11T18:00:00+01:00 }
sources:
  - resource: https://www.gov.uk/service-manual/user-research/plan-round-of-user-research
    title: "GOV.UK Service Manual, plan a round of user research, passages read on 2026-12-11"
  - resource: https://www.gov.uk/service-manual/user-research/analyse-a-research-session
    title: "GOV.UK Service Manual, analyse a research session, passages read on 2026-12-11"
---

# The research shape

Audited 2026-12-11 by User Researcher against https://www.gov.uk/service-manual/user-research/plan-round-of-user-research (**partial**: passages found by search and read, not whole documents; nothing installed).

Re-audit: 90 days — default, not measured

Written 2026-12-11 on the Composer's order to finish the chairs unattended, for the User Researcher. **A proposal; the sketch in `method/work-organisation-by-chair.md` is replaced for this chair.**

## The shape

**Plan:** clear, actionable objectives, tied to what is needed to decide what to do next; then methods and participants. **Analyse together:** **one note per observation**, written as what was seen or heard and **not what it is thought to mean**; then group and decide.

## What a script can check

| Check | Fails or warns |
|---|---|
| A plan names its objective and the decision it serves | fails |
| Each finding links the observations behind it | fails |
| A page of claims names its sources | fails |
| A source carries the date it was read | warns |

**What no script can say:** whether the sample supports the claim, and whether a note records what was seen or what was wanted. **A check that fails on honest work is changed or removed.**

## A voice from data work: *Practical Python Data Wrangling and Data Quality*

The Composer gave this book on 2026-12-12 (Susan E. McGregor, O'Reilly, 2022; all rights reserved, so the copy is not kept). Chapters 1, 3 and 6 were read in part. The notes are in the library's own words, with page numbers, and quote nothing.

- **Quality has two parts** (pp. 71–72). Data is high quality only if it is fit for its purpose and has high internal integrity. Fit comes first and is not optional.
- **Fit is a judgement, not a formula** (p. 73). It asks whether the data represents the thing being studied. The book's example is a thermometer: where it stood, and when it was read, change what the numbers mean.
- **A stand-in measure drifts** (p. 5). Using data about one thing to answer a question about a related thing can distort the conclusion. The gap grows with the scale of the system.
- **Integrity is a list** (p. 80). Necessary: known provenance and good annotation. Important: timely, complete, plentiful, many variables, atomic. Achievable: consistent, clear, structured in dimensions.

**Chapter 6, read more fully** (pp. 215–221). Fit is judged on three tests. **Validity** asks whether the data measures what it is supposed to. **Reliability** asks about accuracy and stability: will the picture change over time? **Representativeness** asks whether the data covers everyone it should. The book's worked example finds a public loan dataset sound but unstable. Cancelled loans are removed between releases, and old versions may not stay available. Its advice is to download and archive each release yourself.

**The denominator problem** (p. 221). You may know how many got something, but not how many applied. The comparison you need was often never collected. Then a count cannot be read as a rate.

**Against this library.** Provenance is the `sources` field, and annotation is the audit line. **Fit is the gap in the library's own counts.** A download count is real data. It answers how often something is installed, not what people chose. The agent-rules study says so. A check on a count could ask for its date, its source and its stated limit.

## First trial

**This library, 2026-12-11:** **47 of 64 method pages name sources**, and **10 carry a dated audit line**. Some pages hold only the Composer's rulings, where a source list is not the right check: **the third check needs to know which pages make outside claims.**

## Second trial, 2026-12-14: the checks run on a real page and on the library

**Run on a real item:** `tools/openproject.md`, written the day before. It names four outside sources, and each source title carries the date it was read. It has a dated audit line. The third and fourth checks pass.

**The first two checks do not apply to it.** A documentation audit has no plan and no observations to link. This is the same finding as the design brief's: the checks belong to user research plans and findings only. A page that audits documentation needs its own two checks, or none.

**Run on the library**, by a script over method, tools and chairs pages:

- **81 pages** name an outside source.
- **36 of them** have no source whose title carries a date.
- **35 of them** have no dated audit line.
- **Twelve of the 36** are the chair reference lists. A reference list is a bibliography, not a page of claims, so the fourth check would warn on honest work.

**What the trial changes, proposed and not ruled.** The fourth check should read the audit line as well as the source title. It should skip a page that is a plain reference list. As written it would warn on a third of the pages it reads.

**How it was counted.** An outside source is any `resource:` address that is not this repository's. A date in a title is a `YYYY-MM-DD` in the title text. The script is not kept. The count is a pattern search, not a verdict on any page.
