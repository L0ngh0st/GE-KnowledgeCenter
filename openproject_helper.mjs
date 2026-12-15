#!/usr/bin/env node
/**
 * openproject_helper.mjs — the Library's read-only OpenProject helper (#422).
 *
 * WHY. One reviewed program in this repository, so one allow rule can name it and a one-off script in a
 * scratch folder is not needed (`method/commands-a-saved-approval-can-match.md`). It only READS: there is
 * no function in this file that sends anything but GET, so a write cannot be added by passing an argument.
 * A write test is a separate, deliberate act with its own approval.
 *
 * Usage (PROJECT is an identifier such as a name with dashes, or a number; ID is a number):
 *   node openproject_helper.mjs me                  who the account is, whether it is active
 *   node openproject_helper.mjs projects            projects the account can see
 *   node openproject_helper.mjs types               work-package types
 *   node openproject_helper.mjs statuses            work-package statuses
 *   node openproject_helper.mjs versions            versions the account can see
 *   node openproject_helper.mjs list PROJECT        work packages of a project, one line each
 *   node openproject_helper.mjs wp ID               one work package, its links, its children
 *
 * The address (OPENPROJECT_URL) and the credential (OPENPROJECT_TOKEN) are read by name from this
 * instance's own env file. The credential is never printed and never placed on a command line.
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ENV_FILE = path.join(os.homedir(), ".config", "openproject-api-ge-library.env");

export class Refused extends Error {}
const refuse = (msg) => { throw new Refused(msg); };

export const checkProject = (p) =>
  (/^[A-Za-z0-9_-]+$/.test(p) && !p.startsWith("-") ? p : refuse(`refused project: ${JSON.stringify(p)}`));
export const checkId = (n) => (/^\d+$/.test(n) ? n : refuse(`refused id: ${JSON.stringify(n)}`));
/** The address must be http(s) and carry no credential or path of its own. */
export const checkUrl = (u) =>
  (/^https?:\/\/[A-Za-z0-9.-]+(:\d+)?\/?$/.test(u) ? u.replace(/\/$/, "") : refuse("OPENPROJECT_URL is not a plain http(s) address"));
export const readEnv = (text) => {
  const out = {};
  for (const l of text.split("\n")) {
    const m = l.match(/^\s*(?:export\s+)?([A-Z_]+)=(.*)$/);
    if (m) out[m[1]] = m[2].trim().replace(/^["']|["']$/g, "");
  }
  return out;
};

const config = () => {
  const env = readEnv(fs.readFileSync(ENV_FILE, "utf8"));
  if (!env.OPENPROJECT_TOKEN) refuse("OPENPROJECT_TOKEN not found in this instance's credential file");
  if (!env.OPENPROJECT_URL) refuse("OPENPROJECT_URL not found in this instance's credential file");
  return { base: checkUrl(env.OPENPROJECT_URL) + "/api/v3", token: env.OPENPROJECT_TOKEN };
};

// The only network function in this file, and it only sends GET.
const get = async (p) => {
  const { base, token } = config();
  const r = await fetch(base + p, {
    method: "GET",
    headers: { Authorization: "Basic " + Buffer.from(`apikey:${token}`).toString("base64") },
    signal: AbortSignal.timeout(60000),
  });
  const text = await r.text();
  if (!r.ok) {
    let id = "";
    try { id = JSON.parse(text).errorIdentifier || ""; } catch { /* not JSON */ }
    refuse(`HTTP ${r.status} on GET ${p} ${id}`.trim());
  }
  return text ? JSON.parse(text) : null;
};
const items = (d) => d?._embedded?.elements ?? [];
const title = (l) => l?.title ?? "none";

const commands = {
  async me() {
    const u = await get("/users/me");
    console.log(`${u.login} status=${u.status} admin=${u.admin ?? "not shown"}`);
  },
  async projects() {
    for (const p of items(await get("/projects"))) console.log(`${p.id} ${p.identifier} ${p.name}`);
  },
  async types() {
    for (const t of items(await get("/types"))) console.log(`${t.id} ${t.name}`);
  },
  async statuses() {
    for (const s of items(await get("/statuses"))) console.log(`${s.id} ${s.name}`);
  },
  async versions() {
    for (const v of items(await get("/versions"))) console.log(`${v.id} ${v.name} ${v.status} sharing=${v.sharing} project=${title(v._links.definingProject)}`);
  },
  async list(project) {
    const d = await get(`/projects/${checkProject(project)}/work_packages?pageSize=100`);
    console.log(`total ${d.total}`);
    for (const w of items(d)) {
      const tv = (w._links.targetVersions ?? []).map((x) => x.title).join(",") || "none";
      console.log(`${w.id} ${title(w._links.type)} | ${w.subject} | ${title(w._links.status)} | targetVersions=${tv}`);
    }
  },
  async wp(id) {
    const w = await get(`/work_packages/${checkId(id)}`);
    const tv = (w._links.targetVersions ?? []).map((x) => x.title).join(",") || "none";
    console.log(`${w.id} ${title(w._links.type)} | ${w.subject} | ${title(w._links.status)} | lockVersion=${w.lockVersion}`);
    console.log(`project=${title(w._links.project)} parent=${title(w._links.parent)} version=${title(w._links.version)} targetVersions=${tv}`);
    for (const c of w._links.children ?? []) console.log(`child ${c.href.split("/").pop()} ${c.title}`);
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const [cmd, ...args] = process.argv.slice(2);
  const want = { me: 0, projects: 0, types: 0, statuses: 0, versions: 0, list: 1, wp: 1 };
  try {
    if (!Object.hasOwn(commands, cmd) || args.length !== want[cmd]) refuse("usage: me | projects | types | statuses | versions | list PROJECT | wp ID  (read only)");
    await commands[cmd](...args);
  } catch (e) {
    console.error(`openproject_helper.mjs: ${e instanceof Refused ? e.message : "failed: " + e.message.slice(0, 300)}`);
    process.exit(1);
  }
}
