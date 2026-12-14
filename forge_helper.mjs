#!/usr/bin/env node
/**
 * forge_helper.mjs — the Library's tracker helper (#438).
 *
 * WHY. `method/commands-a-saved-approval-can-match.md` asks for one fixed program per instance for the
 * tracker, so one allow rule can name it and no wide interpreter rule is needed. Written to the shape the
 * Workshop described as a pattern; none of its code is copied, and it could not be: it reads the
 * Workshop's own credential, and run here it would sign as the Workshop.
 *
 * Usage (REPO is a repository name; the owner is read from this repository's own remote):
 *   node forge_helper.mjs get    REPO NUMBER      title, state, body, then every comment
 *   node forge_helper.mjs count  REPO             number of open issues
 *   node forge_helper.mjs since  REPO ISO-TIME    issues and pull requests updated since, one line each
 *   node forge_helper.mjs issue   REPO TITLE BODYFILE        open an issue
 *   node forge_helper.mjs comment REPO NUMBER BODYFILE       post BODYFILE as a comment
 *   node forge_helper.mjs close   REPO NUMBER                close an issue or pull request
 *   node forge_helper.mjs pr      REPO HEAD BASE TITLE BODYFILE   open a pull request
 *   node forge_helper.mjs merge   REPO NUMBER                merge a pull request, THIS repository only
 *
 * Bodies come from a FILE, never the command line, and an empty file is refused. Merge is refused for any
 * repository but the one this file lives in: an instance merges only where it leads (the floor, section 1).
 *
 * The forge's address and owner come from `git remote get-url origin` of this repository, so no address
 * is written in this file. The credential is read by name (JETON_FORGEJO) from this instance's own env
 * file and is never printed or placed on a command line.
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const TOKEN_FILE = path.join(os.homedir(), ".config", "forgejo-api-ge-knowledgecenter.env");

export class Refused extends Error {}
const refuse = (msg) => { throw new Refused(msg); };

export const checkRepo = (name) =>
  (/^[A-Za-z0-9._-]+$/.test(name) && name !== "." && name !== ".." ? name : refuse(`refused repository name: ${JSON.stringify(name)}`));
export const checkNumber = (n) => (/^\d+$/.test(n) ? n : refuse(`refused number: ${JSON.stringify(n)}`));
export const checkBranch = (b) => (/^[A-Za-z0-9._\/-]+$/.test(b) && !b.startsWith("-") && !b.includes("..") ? b : refuse(`refused branch name: ${JSON.stringify(b)}`));
/** Merge only in the repository this file lives in. */
export const checkLead = (repo, lead) => (repo === lead ? repo : refuse(`merge refused outside ${lead}: ${JSON.stringify(repo)}`));
export const checkTime = (t) =>
  (/^\d{4}-\d{2}-\d{2}/.test(t) && !Number.isNaN(Date.parse(t)) ? t : refuse(`refused time: ${JSON.stringify(t)}`));

/** `http://host:port/owner/Repo.git` -> { api, owner }. Anything else is refused, not guessed. */
export const parseRemote = (url) => {
  const m = String(url).trim().match(/^(https?:\/\/)(?:[^@/]*@)?([^/]+)\/([A-Za-z0-9._-]+)\/[A-Za-z0-9._-]+?(?:\.git)?$/);
  return m ? { api: `${m[1]}${m[2]}/api/v1`, owner: m[3] } : refuse("could not read the forge address and owner from the origin remote");
};

const leadName = () => path.basename(execFileSync("git", ["-C", HERE, "remote", "get-url", "origin"], { encoding: "utf8" }).trim().replace(/\.git$/, ""));
const origin = () => parseRemote(execFileSync("git", ["-C", HERE, "remote", "get-url", "origin"], { encoding: "utf8" }));

const token = () => {
  const line = fs.readFileSync(TOKEN_FILE, "utf8").split("\n").find((l) => l.startsWith("JETON_FORGEJO="));
  if (!line) refuse("JETON_FORGEJO not found in this instance's credential file");
  return line.slice("JETON_FORGEJO=".length).trim().replace(/^["']|["']$/g, "");
};

const get = async (p) => {
  const { api } = origin();
  const r = await fetch(api + p, { headers: { Authorization: `token ${token()}` }, signal: AbortSignal.timeout(60000) });
  const text = await r.text();
  if (!r.ok) refuse(`HTTP ${r.status} on GET ${p}: ${text.slice(0, 300)}`);
  return { data: text ? JSON.parse(text) : null, headers: r.headers };
};

const send = async (method, p, body) => {
  const { api } = origin();
  const r = await fetch(api + p, {
    method,
    headers: { Authorization: `token ${token()}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(60000),
  });
  const text = await r.text();
  if (!r.ok) refuse(`HTTP ${r.status} on ${method} ${p}: ${text.slice(0, 300)}`);
  return { status: r.status, data: text ? JSON.parse(text) : null };
};
export const readBody = (file) => {
  const text = fs.readFileSync(file, "utf8");
  return text.trim() ? text : refuse(`body file is empty: ${file}`);
};

const commands = {
  async get(repo, n) {
    const base = `/repos/${origin().owner}/${checkRepo(repo)}/issues/${checkNumber(n)}`;
    const i = (await get(base)).data;
    console.log(`#${i.number} ${i.title} [${i.state}] by ${i.user.login}, ${i.created_at}\n\n${i.body || ""}`);
    for (const c of (await get(`${base}/comments`)).data) console.log(`\n--- ${c.user.login} ${c.created_at}\n${c.body}`);
  },
  async count(repo) {
    const r = await get(`/repos/${origin().owner}/${checkRepo(repo)}`);
    console.log(r.data.open_issues_count);
  },
  async issue(repo, title, bodyfile) {
    if (!title.trim()) refuse("empty title");
    const r = await send("POST", `/repos/${origin().owner}/${checkRepo(repo)}/issues`, { title, body: readBody(bodyfile) });
    console.log(`${r.status} #${r.data.number}`);
  },
  async comment(repo, n, bodyfile) {
    const r = await send("POST", `/repos/${origin().owner}/${checkRepo(repo)}/issues/${checkNumber(n)}/comments`, { body: readBody(bodyfile) });
    console.log(`${r.status} comment ${r.data.id}`);
  },
  async close(repo, n) {
    const r = await send("PATCH", `/repos/${origin().owner}/${checkRepo(repo)}/issues/${checkNumber(n)}`, { state: "closed" });
    console.log(`${r.status} #${r.data.number} ${r.data.state}`);
  },
  async pr(repo, head, base, title, bodyfile) {
    if (!title.trim()) refuse("empty title");
    const r = await send("POST", `/repos/${origin().owner}/${checkRepo(repo)}/pulls`, { head: checkBranch(head), base: checkBranch(base), title, body: readBody(bodyfile) });
    console.log(`${r.status} #${r.data.number}`);
  },
  async merge(repo, n) {
    checkLead(checkRepo(repo), leadName());
    const r = await send("POST", `/repos/${origin().owner}/${repo}/pulls/${checkNumber(n)}/merge`, { Do: "merge" });
    console.log(`${r.status} merged`);
  },
  async since(repo, when) {
    // The forge wants a full time with a zone; a time without one is read as this machine's local time.
    const q = `state=all&limit=50&since=${encodeURIComponent(new Date(checkTime(when)).toISOString())}`;
    const list = (await get(`/repos/${origin().owner}/${checkRepo(repo)}/issues?${q}`)).data;
    for (const i of list) console.log(`#${i.number} ${i.pull_request ? "PR" : "issue"} [${i.state}] ${i.updated_at} ${i.title}`);
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const [cmd, ...args] = process.argv.slice(2);
  const want = { get: 2, count: 1, since: 2, issue: 3, comment: 3, close: 2, pr: 5, merge: 2 };
  try {
    if (!commands[cmd] || args.length !== want[cmd]) refuse("usage: get REPO N | count REPO | since REPO ISO-TIME | issue REPO TITLE BODYFILE | comment REPO N BODYFILE | close REPO N | pr REPO HEAD BASE TITLE BODYFILE | merge REPO N");
    await commands[cmd](...args);
  } catch (e) {
    console.error(`forge_helper.mjs: ${e instanceof Refused ? e.message : "failed: " + e.message.slice(0, 300)}`);
    process.exit(1);
  }
}
