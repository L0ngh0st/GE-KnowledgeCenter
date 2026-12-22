---
type: Method
title: "Why an agent's web request is refused, and the routes a site accepts"
description: "The site's side of agent web access: three reasons a plain request fails, the routes a site accepts (an API, a signed agent, markdown on request, declared rules, payment), what two open-source and hosted crawlers do when a site says no, what an unverified agent meets on a Cloudflare site, and the workaround this library does not write up"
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
  - resource: https://github.com/firecrawl/firecrawl/issues/1363
    title: "Firecrawl issue 1363: self-hosted blocked by a Cloudflare challenge, closed as a feature of the cloud offering, read on 2026-12-15"
  - resource: https://github.com/firecrawl/firecrawl/issues/2257
    title: "Firecrawl issue 2257: self-hosted fails where another browser service succeeds on the same host, closed as not planned, read on 2026-12-15"
  - resource: https://github.com/firecrawl/firecrawl/issues/2350
    title: "Firecrawl issue 2350: self-hosted loops after anti-bot blocks, closed as not planned, read on 2026-12-15"
  - resource: https://blog.cloudflare.com/introducing-pay-per-crawl/
    title: "Cloudflare, pay per crawl: the 402 flow and the beta wording, read on 2026-12-15"
  - resource: https://developers.cloudflare.com/ai-crawl-control/features/pay-per-crawl/use-pay-per-crawl-as-ai-owner/crawl-pages/
    title: "Cloudflare, pay per crawl for a crawler operator: prerequisites and signing, read on 2026-12-15"
  - resource: https://cdn.jsdelivr.net/gh/jina-ai/reader@main/README.md
    title: "Jina Reader README: licence, self-hosting and what it says about refused sites, read on 2026-12-15"
  - resource: https://jina.ai/en-US/api-dashboard/rate-limit/
    title: "Jina rate limits for Reader, undated page, read on 2026-12-15"
  - resource: https://blog.cloudflare.com/browser-run-for-ai-agents
    title: "Cloudflare, Browser Run: a hosted browser for agents and what it says about bot identity, read on 2026-12-15"
  - resource: https://proxidize.com/api/md/blog/firecrawl-self-host-proxies/
    title: "A vendor post reporting 403 on a self-hosted Firecrawl, found by search, not read in full"
  - resource: https://github.com/unclecode/crawl4ai/issues/2639
    title: "Crawl4AI issue 2639, a user reports 'Blocked by anti-bot protection', unanswered, read on 2026-12-19"
  - resource: https://github.com/unclecode/crawl4ai/issues/2616
    title: "Crawl4AI issue 2616, a request to sign requests with Web Bot Auth, read on 2026-12-19"
  - resource: https://developers.cloudflare.com/bots/concepts/bot/verified-bots/
    title: "Cloudflare, verified bots and agent access policies, read on 2026-12-19"
  - resource: https://github.com/unclecode/crawl4ai/pull/2723
    title: "Crawl4AI pull request 2723, whose description states the anti-bot check's size and text thresholds, read on 2026-12-19"
  - resource: https://developers.cloudflare.com/bots/concepts/bot/
    title: "Cloudflare, bot concepts, where an agent is defined, read on 2026-12-19"
  - resource: https://developers.cloudflare.com/bots/additional-configurations/block-ai-bots/
    title: "Cloudflare, AI Crawler and Agent access policies, read on 2026-12-19"
  - resource: https://developers.cloudflare.com/bots/concepts/bot-score/
    title: "Cloudflare, bot scores, read on 2026-12-19"
  - resource: https://jina.ai/legal/
    title: "Jina, legal page holding the terms and conditions, read on 2026-12-19"
  - resource: https://jina.ai/reader/
    title: "Jina, the Reader page with its limits, read on 2026-12-19"
  - resource: https://developers.cloudflare.com/bots/get-started/bot-fight-mode/
    title: "Cloudflare, Bot Fight Mode, read on 2026-12-22"
  - resource: https://developers.cloudflare.com/bots/get-started/super-bot-fight-mode/
    title: "Cloudflare, Super Bot Fight Mode, read on 2026-12-22"
  - resource: https://developers.cloudflare.com/waf/tools/browser-integrity-check/
    title: "Cloudflare, Browser Integrity Check, on by default, read on 2026-12-22"
  - resource: https://developers.cloudflare.com/waf/custom-rules/
    title: "Cloudflare, custom rules and their number per plan, read on 2026-12-22"
  - resource: https://developers.cloudflare.com/waf/rate-limiting-rules/
    title: "Cloudflare, rate limiting rules and their number per plan, read on 2026-12-22"
  - resource: https://developers.cloudflare.com/cloudflare-challenges/reference/supported-browsers/
    title: "Cloudflare, which clients can solve a challenge, read on 2026-12-22"
  - resource: https://developers.cloudflare.com/cloudflare-challenges/precursor/
    title: "Cloudflare, Precursor, session-based verification, read on 2026-12-22"
  - resource: https://community.n8n.io/t/296663
    title: "n8n forum, a 403 challenge page met by a workflow, read on 2026-12-22"
  - resource: https://community.n8n.io/t/303034
    title: "n8n forum, a challenge met by the HTTP node and not by the poster's browser, read on 2026-12-22"
  - resource: https://github.com/unclecode/crawl4ai/issues/170
    title: "Crawl4AI issue 170, an Akamai 403, read on 2026-12-22"
  - resource: https://github.com/unclecode/crawl4ai/issues/225
    title: "Crawl4AI issue 225, a block page, read on 2026-12-22"
  - resource: https://github.com/unclecode/crawl4ai/issues/504
    title: "Crawl4AI issue 504, refused where the reporter's own browser was not, read on 2026-12-22"
  - resource: https://github.com/unclecode/crawl4ai/issues/790
    title: "Crawl4AI issue 790, a Cloudflare checkbox, read on 2026-12-22"
  - resource: https://github.com/unclecode/crawl4ai/issues/1002
    title: "Crawl4AI issue 1002, challenge pages in users' logs, read on 2026-12-22"
  - resource: https://github.com/unclecode/crawl4ai/issues/1038
    title: "Crawl4AI issue 1038, a Google captcha page, read on 2026-12-22"
  - resource: https://github.com/unclecode/crawl4ai/issues/1493
    title: "Crawl4AI issue 1493, a Cloudflare challenge page and the maintainer's reply, read on 2026-12-22"
  - resource: https://github.com/unclecode/crawl4ai/issues/1757
    title: "Crawl4AI issue 1757, the maintainer's reply on Cloudflare detection, read on 2026-12-22"
  - resource: https://github.com/unclecode/crawl4ai/issues/278
    title: "Crawl4AI issue 278, the server's own 403, read on 2026-12-22"
  - resource: https://github.com/unclecode/crawl4ai/issues/1019
    title: "Crawl4AI issue 1019, a Cloudflare check reported on one site, read on 2026-12-22"
card: none
---

# Why an agent's web request is refused, and the routes a site accepts

Audited 2026-12-15 by User Researcher against https://blog.cloudflare.com/signed-agents/ (**partial**: sixteen pages and issue threads were read through a reading agent, not a browser; in that audit nothing was installed, run or sent to any site; comparison pages were seen only as search results).

Partial follow-up 2026-12-19: through a reading agent, six pages read (Crawl4AI issues 2639 and 2616 and pull request 2723, and Cloudflare's bots overview, bot concepts and verified-bots pages), with each quoted string checked verbatim against its page; then Crawl4AI's search pages two to seven, and issues 170 and 1493, whose key strings were checked verbatim by a second reading agent. Issues 1757, 1019 and 278 were then the first agent's report, paraphrased and not checked; all three were read as excerpts on 2026-12-22, with these results: 278 is the 403 of the user's own Crawl4AI server, as the maintainer explains in the thread, and is not a site refusal; 1019 reports a Cloudflare check on one site, with no log or status code seen in the excerpt, and is not counted below; 1757 is quoted below. The Cloudflare access-policy and bot-score pages and Jina's legal and Reader pages were read the same day through reading agents and are not checked verbatim; the tail of Jina's legal page was read in a second fetch that, as the agent reported, returned its text directly. The audit date above is not moved, because the sixteen earlier pages were not read again.

Second follow-up 2026-12-22, one session with no reading agent: the pages were fetched as text with a plain HTTP client that named itself as a research reader, so requests did reach those sites, and a script called GitHub's API. Cloudflare's feature pages were read, two n8n forum threads were read in part, and every Crawl4AI issue the search returns was fetched and scanned by script; the quoted strings below were matched against the fetched text. Cloudflare's own community forum answered that client with HTTP 403 and a "Just a moment..." page, and was not tried again.

Re-audit: 30 days — chosen short on purpose, not measured: Cloudflare pages changed as recently as 2026-07-15, and most of this page rests on them.

## What this page is for

`tools/web-research.md` covers the agent's own routes and how they fail. This page covers the other side: why a site refuses an agent, and which requests it accepts. The request behind it was user feedback that sites block basic AI requests. **Four Firecrawl issue threads show the pattern for one tool, and Crawl4AI's own tracker shows it for a second** (see the sections read on 2026-12-19 and 2026-12-22).

## Why a plain request fails

- **How the tool fetches.** Self-hosted Firecrawl is refused where its cloud service is not. Issue 1363 reports a 403 "Just a moment..." challenge. A contributor answered that bypassing bot protection "is a feature of the cloud offering", and the issue closed.
- **What the browser looks like.** In issue 2257 a self-hosted instance failed on a site that returned 403, while another browser service worked from the same server. The reporter reads this as a browser problem, not an address problem. It was closed "not planned".
- **What happens after the refusal.** In issue 2350 a self-hosted worker looped on "Waterfalling to next engine..." until it stopped responding. It was closed "not planned", and three proposed fixes were not merged.
- **Where it comes from.** A vendor post reports a Firecrawl Docker deployment refused on a cloud host, while the same site loaded from a laptop. That is one report, from a vendor.
- **Who it says it is.** A bare request carries no identity. Cloudflare sorts AI traffic into search, agent and training, and a site sets a rule for each.
- **What the site wants.** A refusal can simply be the site's policy. A different address or a disguised browser does not turn a policy into permission.

## Routes a site accepts

1. **An official API or feed.** A called endpoint cannot present a challenge page. `tools/web-research.md` makes the same point from the agent's side.
2. **A signed agent.** Web Bot Auth signs each request with HTTP Message Signatures (RFC 9421), using the headers `Signature-Input`, `Signature` and `Signature-Agent`. Cloudflare recognises signed agents "by their cryptographic signatures". An operator applies through a form in the dashboard. The first named cohort is ChatGPT agent, Goose, Browserbase and Anchor Browser.
3. **Signing is not access.** The page says Enterprise customers "will be able to take action on signed agents as a group", and calls this coming "soon". A site can therefore still decline a signed agent.
4. **Markdown on request.** An agent can send `Accept: text/markdown`. Cloudflare's 2026-04-17 report says it "passes on 3.9% of sites", so most sites will not answer it yet.
5. **Rules the site declares.** `robots.txt` exists on 78% of sites, but only 4% declare AI preferences in it (Content Signals). The file is "voluntary" and "does not prevent crawlers from accessing your content at a technical level". Enforcement belongs to a separate product.
6. **Payment.** Cloudflare's pay-per-crawl is "currently in private beta" in its launch post of 2025-07-01. A paid URL answers HTTP 402 with a `crawler-price` header. The crawler retries with `crawler-exact-price` or states `crawler-max-price` up front. A crawler must first comply with Web Bot Auth, and its payment headers must be inside the signature. Payment runs through Stripe.

## What the open-source and hosted crawlers do

| Tool | Licence, as read | When a site says no |
|---|---|---|
| Firecrawl | AGPL-3.0 for the core, MIT for the SDKs and some UI. AGPL can oblige you to publish your changes if you serve users from it. | Self-hosted, it fails on protected sites and the maintainers closed three such threads as a cloud feature or "not planned". The README says the self-hosted server leaves out Alexandria, a Cloud service. |
| Crawl4AI | Apache 2.0 **plus an attribution clause**: a public use must carry a named credit line. | Its tracker holds reports of real sites refusing it (read on 2026-12-22, below). The maintainer's replies on 1493 and 1757 name stealth mode and an undetected browser adapter. |
| Jina Reader | Apache-2.0 for the code. The README says "Feel free to use Reader API in production". | The hosted service allows 20 requests a minute without a key and 500 with a free key. The README says nothing about respecting a refusal. Its troubleshooting section points to a browser engine and a proxy that it says handles anti-bot challenges. That is the workaround this page does not write up. |

**The Firecrawl MCP server's licence and every price were not read.** Search results disagree on both, so none is stated here. The Jina rate-limit page carries no date.

## What this library does not write up

Stealth browsers and rotating proxies exist to defeat a block. That is getting around a refusal a site owner set. It is a decision for the Composer, not a research default, so this page names it and stops.

## Not read or not settled, and what each would settle

| Item | What it would settle |
|---|---|
| A person's own browser driven by an agent | Whether a site treats it like the person. No page or thread read states it: **unanswered**. |
| Whether a general Browser Run session identifies itself as a bot | Still unread: the bots FAQ address returned HTTP 404. The Browser Run post says only its crawl feature is a signed agent that "does not bypass" bot protections. |
| What an unverified agent meets on a site with default settings | Partly answered, below. Whether Bot Fight Mode is off on a new domain, and how an unverified bot is matched, are not stated on the pages read. |
| Crawl4AI's pull requests in the same search | The search returns them with the issues; their text was fetched and not read. |
| Jina's other terms and the Reader FAQ | The terms were read, not a Reader FAQ: the Reader page has none, and the legal page, as the second agent reported reading it to its end, has no section headed acceptable use; its use restrictions sit in section 4.5 of the terms. |

## Read on 2026-12-22

**Forums outside GitHub: the general pattern matches; the two crawlers were not the subject.** On the n8n forum, a workflow builder reports that their request node "gets a 403 “Just a moment…” Cloudflare challenge page instead of the actual content" (thread 296663). One reply found that one of the three sites was not on Cloudflare, and judged its 403 almost certainly a filter on the default User-Agent. In thread 303034 a poster reports a challenge from the HTTP node and none in their browser. Searches of that forum and of Hacker News comments surfaced no report about self-hosted Firecrawl or Crawl4AI being refused; the searches were few and only their first hits were looked at. So the forums read support "a plain client is refused", and neither confirm nor contradict the issue threads about these two tools.

**What an unverified agent meets on a Cloudflare site.**

| Feature | On a site whose owner changed nothing | What it does to an agent |
|---|---|---|
| Browser Integrity Check | "Browser Integrity Check is enabled by default." | It "looks for common HTTP headers abused most commonly by spammers and denies access", and challenges a missing or non-standard user agent. For an automated client blocked with error 1010 the page says to send a descriptive `User-Agent`: "You do not need to impersonate a browser." |
| AI access policies | Allow, for new domains (read on 2026-12-19) | See the section below. |
| Bot Fight Mode (Free plan) | The page gives steps to turn it on and states no default. | "When enabled", it challenges "traffic matching patterns of known bots". The owner cannot skip it with custom rules. Super Bot Fight Mode, on paid plans, can challenge or block and accepts exceptions. |
| Custom rules | Written by the owner; 5 on Free. No default rule is stated on the page. | Block or challenge whatever the owner's expression matches. |
| Rate limiting rules | Written by the owner; 1 on Free. No default rule is stated on the page. | Act on requests over the owner's limit. |

A challenge is where a plain agent stops. The supported-browsers page lists as unsupported "Command-line tools such as `wget`, `curl`, or others that lack JavaScript execution capabilities required for Cloudflare Challenges", and says "Automated browsers are not supported for solving production challenges." This page infers that an agent which is challenged has no supported way through; the routes above (an API, signing, the site's permission) are the ones left.

**Crawl4AI's tracker, all issues the search returns.** The search for `cloudflare OR blocked OR 403 OR captcha`, run through GitHub's API, returned 167 results: 92 issues and 75 pull requests. The order differs from the web pages read on 2026-12-19, so the 26 threads left then cannot be listed one by one; instead every issue was fetched with its comments, scanned for status codes and challenge wording, and the matches read as excerpts, not end to end. Reports of a real site refusing or challenging the crawler include 170 (Akamai, 403), 225 (a "Sorry, you have been blocked" page), 504, 790 (a Cloudflare checkbox), 1002 (logs holding "Verifying you are human" for two sites), 1038 (a Google captcha page) and 1493. On 1757 the reporter attached no log; the maintainer replied "Cloudflare bot detection is site-specific and depends on the target site's security configuration" and suggested stealth mode or the undetected browser adapter. **This replaces the count of two from 2026-12-19**, which rested mostly on listing lines. The list is what the script and the excerpts surfaced, not a proven total.

**A person's own browser session: unanswered.** Two users report being refused in an automated browser where their own browser got through (Crawl4AI 504, n8n 303034). The supported-browsers page names "Browser automation frameworks, such as Selenium, Puppeteer, Playwright, and Cypress" as unsupported for production challenges. Cloudflare's Precursor, when an owner arms it, lets behaviour across a whole session affect the bot score, to catch "automation that appears legitimate in individual requests". None of this says how a person's everyday browser, steered by an agent, is treated.

## Read on 2026-12-19, from the card's open items

- **Crawl4AI's own tracker, search pages one to seven (163 results; page eight returned none; the count of two below is replaced by the 2026-12-22 reading above):** the refusal pattern is **confirmed in two older threads** and **not seen in the newest**. Of the 31 threads about blocking on pages two to seven, two show a real site refusing the crawler, and their key strings were checked verbatim against the pages: issue 170 (October 2024), whose headers read `status_code=403` and `'server': 'AkamaiGHost'`, and issue 1493 (September 2025), whose log reads "Verifying you are human. This may take a few seconds." The maintainer's closing comment on 1493, dated 2026-03-07, reads "Cloudflare bot detection is site-specific and not a crawl4ai bug." and goes on to name stealth mode, the undetected browser adapter and a CAPTCHA solving service. On 170 the maintainer said the site could be crawled with headless turned off. Issues 1757 and 1019 describe a Cloudflare block as reported by the reading agent, with no log or status code attached; issue 278 is a 403 from the user's own Crawl4AI server, as the agent reported, and is not a site refusal. About ten of the newest threads, judged from their titles only, appear to concern Crawl4AI's own anti-bot check and the 403 its server returns to its own callers when the check fires; if so, they are not site refusals. Issue 2639 is one of the newest, and its error, "Structural: no_content_elements, script_heavy_shell (7464 bytes, 95 chars visible)", comes from that check, which pull request 2723 describes as treating "a page under 5 KB with fewer than 50 visible characters as blocked". Issue 2616 asks for Web Bot Auth signing so sites can verify the crawler; a maintainer replied "We'll discuss it as a team and get back to you here once we've decided", so nothing is decided. **Not checked:** 26 of the 31 threads were read from their listing line only, and the contents of issues 1757, 1019 and 278 were the reading agent's report, not checked verbatim on that day.
- **Cloudflare, verified bots:** a verified bot is one that "is transparent about who it is and what it does" and obeys robots.txt and reasonable rates; all customers can set "AI Crawler and Agent access policies" to block or allow. An agent is "Automated activity acting in real time on a person's behalf". This supports that Cloudflare's verification rests on declared identity together with behaviour: the same page requires that the bot "obeys `robots.txt` and crawl directives, maintains reasonable request rates".

- **Cloudflare, AI Crawler and Agent access policies and bot scores, read through a reading agent and not checked verbatim:** for a new domain the Search, Agents and Training policies all default to allow. Each policy applies to verified bots with that behaviour and to matching unverified bots; the page does not say how an unverified bot is matched. Personal Agents inherit the Agents policy by default, and Cloudflare recommends allowing them. A request with a missing or empty User-Agent header gets a bot score of 1 from the Heuristics engine, which applies to Enterprise Bot Management only. This page infers that a new domain left on the default AI access policies does not block agents by those policies. The defaults are stated for new domains only. Bot Fight Mode, custom rules and rate limits were read on 2026-12-22, above.
- **Jina's terms, read through reading agents and not checked verbatim, at https://jina.ai/legal/ (last modified 2026-05-04; the page itself says the terms were written before Jina GmbH was acquired by Elastic and may no longer reflect current data processing):** the terms bar using automated methods to extract data from Jina's own website or services, which this page reads as aimed at Jina's site and not at what Reader fetches; they make the customer solely responsible for checking that fetched material is lawfully accessible, and they bar using the output to build a competing service. The Reader page states its rate limits (20 requests a minute without a key, 500 with a free key). Neither the Reader page nor the legal page says anything about robots.txt, honoring a site's blocks or fetching logged-in content. For the legal page this rests on a second reading agent, which reported that it read the tail (characters 39,965 to 65,359) as text returned directly, through to the footer and the imprint; the only automated-access clause is the one above, in section 4.5 of the terms. The legal page has no section headed acceptable use, and its use restrictions sit in section 4.5 of the terms. Its footer says the services are "intended for professional use only", which the agent reported as the page's own wording. **A search summary said Reader does not circumvent site defences and honors blocks; what was read does not say so, so this page does not state it.**

## Recommended (Composer to accept or decline)

- **User Researcher** — read what is still unread in the table above, then write one partial tool page per candidate. Status: proposed.
- **Software Engineer** — give any agent of this estate that fetches pages an honest identity first, and sign it only if it is operated as a service. Status: proposed.
