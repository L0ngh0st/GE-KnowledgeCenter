---
type: Method
title: "Why an agent's web request is refused, and the routes a site accepts"
description: "The site's side of agent web access: three reasons a plain request fails, the routes a site accepts (an API, a signed agent, markdown on request, declared rules, payment), what two open-source and hosted crawlers do when a site says no, and the workaround this library does not write up"
status: draft
claim_level: documented
serves: [User Researcher, Software Engineer]
generated: { by: agent:ge-knowledgecenter, at: 2026-12-15T00:50:00+01:00 }
sources:
  - resource: https://blog.cloudflare.com/signed-agents/
    title: "Cloudflare, signed agents: how an agent is recognised, read on 2026-12-15"
  - resource: https://blog.cloudflare.com/web-bot-auth
    title: "Cloudflare, Web Bot Auth: the signing standard and headers, read on 2026-12-15"
  - resource: https://blog.cloudflare.com/agent-readiness/
    title: "Cloudflare, Agent Readiness: how many sites state rules for agents, read on 2026-12-15"
  - resource: https://developers.cloudflare.com/bots/additional-configurations/managed-robots-txt/index.md
    title: "Cloudflare, managed robots.txt: what the file cannot enforce, read on 2026-12-15"
  - resource: https://developers.cloudflare.com/ai-audit/features/pay-per-crawl/
    title: "Cloudflare, pay per crawl: an index page only, read on 2026-12-15"
  - resource: https://raw.githubusercontent.com/unclecode/crawl4ai/main/LICENSE
    title: "Crawl4AI licence file, read on 2026-12-15"
  - resource: https://github.com/firecrawl/firecrawl
    title: "Firecrawl README and licence, read on 2026-12-15"
  - resource: https://proxidize.com/api/md/blog/firecrawl-self-host-proxies/
    title: "A vendor post reporting 403 on a self-hosted Firecrawl, found by search, not read in full"
card: none
---

# Why an agent's web request is refused, and the routes a site accepts

Audited 2026-12-15 by User Researcher against https://blog.cloudflare.com/signed-agents/ (**partial**: seven pages were read through a reading agent, not a browser; nothing was installed, run or sent to any site; one vendor post and several comparison pages were seen only as search results).

Re-audit: 30 days — chosen short on purpose, not measured: Cloudflare pages changed as recently as 2026-07-15, and most of this page rests on them.

## What this page is for

`tools/web-research.md` covers the agent's own routes and how they fail. This page covers the other side: why a site refuses an agent, and which requests it accepts. The request behind it was user feedback that sites block basic AI requests. **That feedback was not read here.** One vendor post and the vendors' own pages are the only evidence of the pattern.

## Why a plain request fails

- **Where it comes from.** A cloud server has a low-trust address. One vendor post reports a Firecrawl Docker deployment refused with 403 on a cloud host, while the same site loaded from a laptop. One post is one report.
- **Who it says it is.** A bare request carries no identity. Cloudflare sorts AI traffic into search, agent and training, and a site sets a rule for each.
- **What the site wants.** A refusal can simply be the site's policy. A different address or a disguised browser does not turn a policy into permission.

## Routes a site accepts

1. **An official API or feed.** A called endpoint cannot present a challenge page. `tools/web-research.md` makes the same point from the agent's side.
2. **A signed agent.** Web Bot Auth signs each request with HTTP Message Signatures (RFC 9421), using the headers `Signature-Input`, `Signature` and `Signature-Agent`. Cloudflare recognises signed agents "by their cryptographic signatures". An operator applies through a form in the dashboard. The first named cohort is ChatGPT agent, Goose, Browserbase and Anchor Browser.
3. **Signing is not access.** The page says Enterprise customers "will be able to take action on signed agents as a group", and calls this coming "soon". A site can therefore still decline a signed agent.
4. **Markdown on request.** An agent can send `Accept: text/markdown`. Cloudflare's 2026-04-17 report says it "passes on 3.9% of sites", so most sites will not answer it yet.
5. **Rules the site declares.** `robots.txt` exists on 78% of sites, but only 4% declare AI preferences in it (Content Signals). The file is "voluntary" and "does not prevent crawlers from accessing your content at a technical level". Enforcement belongs to a separate product.
6. **Payment.** Cloudflare's pay-per-crawl exists. The page read was an index with no status. **That it is a beta, and that it answers HTTP 402, comes from news reports and was not read on Cloudflare's page.**

## What the open-source and hosted crawlers do

| Tool | Licence, as read | When a site says no |
|---|---|---|
| Firecrawl | AGPL-3.0 for the core, MIT for the SDKs and some UI. AGPL can oblige you to publish your changes if you serve users from it. | The README says the self-hosted server leaves out Alexandria, a Cloud service. Further limits come from vendor posts and are not confirmed. |
| Crawl4AI | Apache 2.0 **plus an attribution clause**: a public use must carry a named credit line. | Not read. Search results say stealth and proxy settings are left to the operator. |
| Jina Reader | Not read. | Not read. |

**The Firecrawl MCP server's licence and every price were not read.** Search results disagree on both, so none is stated here.

## What this library does not write up

Stealth browsers and rotating proxies exist to defeat a block. That is getting around a refusal a site owner set. It is a decision for the Composer, not a research default, so this page names it and stops.

## Not read, and what each would settle

| Not read | What it would settle |
|---|---|
| Forum threads and issue trackers for the tools above | Whether the "agents are blocked" feedback matches the vendors' account. |
| Cloudflare's pay-per-crawl sub-pages | Its status, its reply code and how a crawler pays. |
| The Jina Reader documentation | The third candidate on the shortlist. |
| Agents that drive a real browser | Whether a person's own browser session is treated like a person. One comparison says anti-bot systems flag even those. |

## Recommended (Composer to accept or decline)

- **User Researcher** — read the four "Not read" rows from primary sources, then write one partial tool page per candidate. Status: proposed.
- **Software Engineer** — give any agent of this estate that fetches pages an honest identity first, and sign it only if it is operated as a service. Status: proposed.
