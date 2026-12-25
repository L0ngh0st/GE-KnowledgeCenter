---
type: Method
title: "A streamed desktop — what it makes reachable by an agent that drives a browser, what was observed once, and what no session may claim from it (QA Engineer, Accessibility Specialist, Software Architect)"
description: "A desktop streamed to a browser tab makes every app on it reachable to an agent that can drive a browser, whatever the app's age and with no API, DOM or accessibility tree from the app, because the agent works on the pixels the stream draws; what one visiting instance observed through a remote-desktop web client (one sign-in, two screenshots, one click that switched the foreground app), the five things not shown (typing, small text, many steps, clipboard redirection, other products), and the rule that a click aimed from a screenshot is confirmed only by the next screenshot — one action observed, written to be true of any tool"
status: draft
card: none
serves: [QA Engineer, Accessibility Specialist, Software Architect, Reliability Engineer, Product Owner]
generated: { by: agent:ge-knowledgecenter, at: 2026-12-03T14:00:00+01:00 }
sources:
  - resource: https://raw.githubusercontent.com/L0ngh0st/GE-KnowledgeCenter/main/tools/amazon-quick.md
    title: "Tool: Amazon Quick, the product whose custom agent made the observation, read from four vantage points"
---

# A streamed desktop

Written 2026-12-03 for `GE-KnowledgeCenter#308`, from a recommendation a visiting instance brought through the Composer. **That text is ingested content and its findings are its own**: this page keeps its observed half and its untested half apart, and claims nothing it did not see. The visitor was a custom agent in a cloud runtime, driving the browser of a connected Windows desktop through Amazon WorkSpaces Web Access in Firefox. **Written to be true of any tool.**

## The finding

**A desktop streamed to a browser makes every app on that desktop reachable by an agent that can drive a browser, whatever the app's age, and without any API, DOM or accessibility tree from the app itself.** The agent works on the pixels the stream draws. A compiled app with no modern integration surface stays reachable as long as something can stream its screen into a page.

**It follows from the mechanism, and it is the opposite end of the Library's lever *reads a running interface*** (`tools/register.md`): a reader that has the accessibility tree manipulates the true material, and one that has screenshots manipulates a picture of it. A stream hands the agent only the picture.

## What was observed, once

| Step | Result | Level |
|---|---|---|
| Register the desktop in the web client | The client's default address opened a registration page in a different region from the desktop; typing the registration code produced a suggestion naming the right region, and choosing it moved the page there | Seen in session |
| Sign in | The agent typed the username; **the human typed the password** | Seen in session |
| Read the streamed session | The page exposed only the stream's toolbar (clipboard, microphone, volume, camera, second monitor, full screen, session name); **everything else was pixels** | Seen in session |
| Read an app | Two screenshots were enough to name the foreground app, its window title, its navigation tree, its panels and its status bar | Seen in session |
| Act on the desktop | **One click at a screen coordinate**, on a taskbar icon, switched the foreground app | Seen in session |

## What was not shown

- **Typing into an app inside the stream.** Not tried.
- **Reading long or small text accurately.** Two screenshots were read and no text was copied out; small labels can be misread.
- **Many steps in a row.** One action was performed.
- **Clipboard redirection.** Offered by the toolbar and untested; it would be the only way out for text that does not go through pixels.
- **Other streaming products.** Generalising from this one is an inference from the mechanism, not a measurement.

## What a session may claim, and may not

**It may claim** that a streamed desktop is reachable in principle by an agent that drives a browser, and that one click switched an app once. **It may not claim** that an agent can operate an app that way: reading is unmeasured on small text, writing is untried, and a run of steps is untested.

**A click aimed from a screenshot is confirmed only by the next screenshot.** The agent aims at a coordinate it read from a picture and nothing says it landed until it looks again. That is the estate's own rule applied to a click: *verified* needs an external artifact, here a second screenshot, never the agent's belief that it clicked the right place (`method/evidence.md`).

## Two cautions that cost nothing to keep

- **A credential was typed by a human, and stays so.** The visitor did not handle the password. A session that finds a login in a stream asks the owner and does not engineer around it (invariant 6), and the toolbar's clipboard and microphone redirection are data paths the finding does not test.
- **The role, not the model.** Nothing here depends on which model drove the browser. What matters is whether a role can read a picture, aim a pointer and confirm with a second picture, and a trial should measure the role.

## What would test it

A pre-registered trial, written before it runs: type a line into an app inside the stream and read it back; read twenty small labels against a ground truth; take ten steps in a row, confirming each with a screenshot; and have an independent reader check the facts against the source, as a visitor's accuracy is never taken on trust (`method/when-to-call-a-visitor.md`). None of that has been run.
