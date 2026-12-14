---
type: Method
title: "Commands a saved approval can match — one program per call, a fixed helper per tracker, and version control that asks before it destroys (Software Engineer, Reliability Engineer, Agile Facilitator)"
description: "The standard that stops an agent prompting its Composer on every command: one program per shell call with absolute paths, a tracker reached through one fixed helper that reads its own instance's credential by name, bodies from a file, and daily version-control commands allowed while the destructive ones still ask; with the failure that prompted it and what has and has not been observed"
status: draft
card: none
serves: [Software Engineer, Reliability Engineer, Agile Facilitator]
generated: { by: agent:ge-knowledgecenter, at: 2026-12-14T12:00:00+01:00 }
---

# Commands a saved approval can match

Written 2026-12-14 on a proposal from the Workshop (`GE-KnowledgeCenter#435`), made on the Composer's word the same day, by button. **The five rules are his, as the Workshop recorded them on that card.** The wording is the Library's. Nothing here names a host, a path or an account.

## Why it exists

On 2026-12-13 the Composer said that working with an agent prompted him so often that it was "more painful than any use of GE on other subject". The cause was the same in all four instances. A saved approval matches one exact command string. A command chained with `cd`, a pipe, `timeout` or a variable export is a new string every time. A long inline script is another. So no approval ever matched, and he was asked again.

## The standard

1. **One program per shell call, with absolute paths.** No `cd` first and no chain. No pipe or timeout wrapper, since the tool already limits time and output.
2. **The tracker goes through one fixed helper per instance, allowed by its own path.** Never allow an interpreter with any argument. A rule such as `python3 -c *` lets the instance run any code unasked, which is close to having no gate.
3. **The helper reads its own instance's credential by name and never prints it.** Never borrow another instance's helper. It would sign as that instance. A wrong identity does not fail. It succeeds as somebody else.
4. **Bodies come from a file, never from the command line.**
5. **Allow the daily version-control commands, and make the destructive ones ask.** Reset, force-push, clean, branch deletion, stash drop, discarding changes and rebase ask the Composer. A wide `git *` rule covers them silently.

## What was rejected, and why

- **A wide rule for the interpreter.** It stopped the prompts on the first night. It was removed the next morning on his button, because it removed the gate with the prompts.
- **Reusing another instance's helper.** It is the identity failure in rule 3.
- **Setting the credential in the shell around every call.** It is a chained command, so it breaks rule 1. It also exports every variable of the credential file into the shell.

## What has been observed, and what has not

- **Observed:** a fixed helper for the Workshop and one for the tower exist and were reviewed. The Workshop's helper refuses a merge outside its own repository and refuses a repository name that is not well formed. The tests that run it are in its pull request.
- **Not observed:** that the prompts actually stop across a full working day. One instance said so itself on 2026-12-14. A standard that nobody has yet lived under for a day is a proposal that works on the day it was written.
- **Not decided here:** whether each instance adds deny rules. One instance had none and added none.

## What this page does not do

It does not give the helper's code, its path or any instance's settings. It does not rule on which commands each repository allows. The standard is the shape; each instance applies it to its own local settings, which are not committed.

## Where it came from

The proposal and its evidence are on `GE-KnowledgeCenter#435`: `GE-Workshop` pull requests 502 and 503, and the Watcher's thread `agile-watcher#160`.
