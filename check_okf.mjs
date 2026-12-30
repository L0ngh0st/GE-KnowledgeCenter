#!/usr/bin/env node
/**
 * OKF v0.2 conformance check for this bundle.
 * Spec: Open Knowledge Format v0.2 — GoogleCloudPlatform/knowledge-catalog/okf/SPEC.md
 *   https://raw.githubusercontent.com/GoogleCloudPlatform/knowledge-catalog/main/okf/SPEC.md
 *   §8 and §9 re-read 2026-08-28. Address added 2026-09-05: this file had cited the spec
 *   by bare path since it was written, so every run gated a merge against a document no
 *   reader of this bundle could open.
 *
 * MUST (§11): every non-reserved .md has parseable YAML frontmatter with a
 * non-empty `type`; reserved names (index.md, log.md) follow §8/§9.
 * SHOULD: title, description; §5 timestamps are ISO 8601 with an explicit UTC offset;
 * §8 index entries carry the description from the concept they link to.
 *
 * Reserved files were skipped until 2026-08-28, so `conformant` meant the concept
 * documents only — silent about the one file every consumer reads first.
 *
 * COVERAGE, beyond OKF (2026-09-23, GE-KnowledgeCenter#145). Two library rules no spec
 * states, checked here because this is the gate that already reads the index:
 *   · the index and the disk agree — every row names a file, and every page on disk is
 *     either listed or RETIRED (`status: deprecated`), never merely forgotten
 *   · a row added since the routing card existed has a card row, or says why it has none
 */
import { readdirSync, readFileSync, statSync, lstatSync, existsSync } from "node:fs";
import { join, relative, dirname } from "node:path";

const ROOT = process.cwd();
const RESERVED = new Set(["index.md", "log.md"]);
const ACTOR = /^(human:[A-Za-z0-9._-]+|agent:ge-[a-z0-9-]+|process:[A-Za-z0-9._-]+)$/;
// Written before the 2026-09-06 ruling, when the field named a CHAIR rather than an
// instance. They are warned about and never rewritten: which instance wrote a given
// page is not recoverable from git, the API or the text, and assigning one from a guess
// is the failure the whole convention exists to prevent. Untagged is the honest state.
const ACTOR_LEGACY = new Set(["agent:agile-facilitator"]);
const unreadable = [];
const list = (d) => {
  try { return readdirSync(d); }
  catch (e) { unreadable.push(`${relative(ROOT, d) || "."}: unreadable directory (${e.code}), so its pages were not checked`); return []; }
};
const walk = (d) => list(d).flatMap((n) => {
  if (n === ".git" || n === "node_modules") return [];
  const p = join(d, n);
  let st;
  try { st = lstatSync(p); } catch { return []; }   // unreadable or vanished mid-walk
  // ⚠️ A symlink is never followed. `canvas/` points at an Obsidian vault outside this
  // repository — the Composer's visual surface, where the mandalas are traced as
  // Excalidraw drawings. Those drawings are `*.excalidraw.md` files: markdown by
  // extension, not pages by nature, and validating them here would be this gate
  // reporting on someone else's tree. git already ignores the link; so does this.
  if (st.isSymbolicLink()) return [];
  return st.isDirectory() ? walk(p) : p.endsWith(".md") ? [p] : [];
});

/** A day that exists: month 13 and 30 February are shaped like dates and are not one. */
const realDay = (y, m, d) => {
  const t = new Date(Date.UTC(+y, +m - 1, +d));
  return t.getUTCMonth() === +m - 1 && t.getUTCDate() === +d;
};
const isDate = (s) => {
  const m = s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  return !!m && realDay(m[1], m[2], m[3]);
};
const isTimestamp = (s) => {
  const m = s.match(/^(\d{4}-\d{2}-\d{2})T([01]\d|2[0-3]):[0-5]\d:[0-5]\d(Z|[+-](0\d|1[0-4]):[0-5]\d)$/);
  return !!m && isDate(m[1]);
};
const fails = [], warns = [];
let concepts = 0, reserved = 0;

// Line endings are normalised before anything looks at them. On a Windows checkout
// with core.autocrlf=true the working tree holds CRLF while the repository and
// everything raw.githubusercontent.com serves hold LF — so a CR-blind parser
// reports every file as having no frontmatter, on a bundle that is conformant
// to every reader. Measured 2026-08-28: this checker failed two files whose
// published bytes were correct. A check that fails on the platform rather than
// on the artifact teaches its operator to ignore it.
const read = (p) => {
  try { return readFileSync(p, "utf8").replace(/\r\n/g, "\n"); }
  catch (e) {
    const what = `${relative(ROOT, p)}: unreadable file (${e.code}), so it was not checked`;
    if (!unreadable.includes(what)) unreadable.push(what);
    return null;
  }
};

/** The closing line is `---` and nothing else: `----` is a rule in the text, not the end. */
const FENCE = /\n---[ \t]*(?=\n|$)/g;
const fence = (src) => { FENCE.lastIndex = 3; return FENCE.exec(src); };

/** `"at":` is the key `at`. Only a quoted word where a key stands is unquoted; a quoted value is consumed whole. */
const plainKeys = (l) => l.replace(/("(?:[^"\\]|\\.)*"|'[^']*')([ \t]*:(?=\s|$))?/g, (m, quoted, colon, at) =>
  colon && /^[\w-]+$/.test(quoted.slice(1, -1)) && /(^|[{,])[ \t]*(-[ \t]+)?$/.test(l.slice(0, at)) ? `${quoted.slice(1, -1)}:` : m);

/** A title or description is prose: only its own key is unquoted, never a line under it. */
const plainFm = (lines) => {
  let text = false;
  return lines.map((l) => {
    if (/^\S/.test(l)) {
      text = /^(["']?)(title|description)\1[ \t]*:/.test(l);
      if (text) return l.replace(/^(["'])([\w-]+)\1(?=[ \t]*:)/, "$2");
    }
    return text ? l : plainKeys(l);
  }).join("\n");
};

/** Frontmatter body of a source string, or null when there is no parseable block. */
const frontmatter = (src) => {
  if (!src.startsWith("---\n")) return null;
  const end = fence(src);
  return end ? plainFm(src.slice(4, end.index).split("\n")) : null;
};

/** A top-level key: what follows it on its line, and the indented lines under it. */
const block = (fm, key) => {
  const lines = fm.split("\n");
  const i = lines.findIndex((l) => l.startsWith(`${key}:`));
  if (i === -1) return null;
  const under = [];
  for (const l of lines.slice(i + 1)) {
    if (l.trim() && !/^[ \t]/.test(l)) break;
    under.push(l);
  }
  return { inline: lines[i].slice(key.length + 1).trim(), under };
};

/** A top-level text value, folded or not; null when empty. It never borrows the next key's line. */
const scalar = (fm, key) => {
  const b = block(fm, key);
  if (!b) return null;
  const folded = /^[>|][+-]?\d*$/.test(b.inline);
  const rest = b.under.map((l) => l.trim()).filter(Boolean);
  if (!folded && !b.inline && rest.length && /^(- |[\w-]+:(\s|$))/.test(rest[0])) return null;
  return [folded ? "" : b.inline, ...rest].join(" ").trim() || null;
};

/** A line without its `#` comment; a `#` inside quotes is text. */
const uncommented = (l) => l.replace(/("[^"]*"|'[^']*')|(^|\s)#.*$/g, (_, quoted, space) => quoted ?? space);

/** Brackets still open at the end of a line; those inside quotes or a comment do not count. */
const open = (t) => [...uncommented(t).replace(/"[^"]*"|'[^']*'/g, "")].reduce((n, c) => n + ("[{".includes(c) ? 1 : "]}".includes(c) ? -1 : 0), 0);

/** The actor is `generated`'s own `by`: not a `reviewed-by`, and not a `by` nested deeper. */
const actorOf = (gen) => {
  const BY = /^\s*(?:by|"by"|'by')\s*:(?=\s|$)/;
  const bare = (v) => v.trim().replace(/^(["'])(.*)\1$/, "$2");
  const flow = [gen.inline, ...gen.under].map((l) => uncommented(l).trim()).join(" ").trim();
  if (flow.startsWith("{")) {
    let depth = 0;
    for (const m of flow.matchAll(/("[^"]*"|'[^']*'|[^\s,{}[\]:"'][^,{}[\]:]*)[ \t]*:[ \t]*("[^"]*"|'[^']*'|[^,{}[\]]*)|"[^"]*"|'[^']*'|[{[]|[}\]]/g)) {
      if (m[0] === "{" || m[0] === "[") depth++;
      else if (m[0] === "}" || m[0] === "]") depth--;
      else if (depth === 1 && m[1] && bare(m[1]) === "by") return bare(m[2]) || undefined;
    }
    return undefined;
  }
  const lines = gen.under.filter((l) => l.trim() && !l.trim().startsWith("#"));
  const column = Math.min(...lines.map((l) => l.length - l.trimStart().length));
  const own = lines.find((l) => l.length - l.trimStart().length === column && BY.test(l));
  return own && (bare(uncommented(own.replace(BY, ""))) || undefined);
};

/** Every value of a KEY named `key`, at any depth: block lines and flow maps, never text inside a value. */
const keyed = (fm, key) => {
  const out = [];
  const named = (k) => k === key || k.endsWith(`-${key}`);   // `updated-at:` is a time too
  const bare = (v) => v.trim().replace(/^(["'])(.*)\1$/, "$2");
  let folded = -1;                                        // indent of the key that opened a block scalar
  // A joined map repeats what its lines already gave: only what is new in it is added.
  const add = (v, joined) => { if (!joined || !out.includes(v)) out.push(v); };
  const read = (l, joined = false) => {
    const value = l.replace(/^\s*(?:-\s+)?(?:[\w-]+:(?=\s|$))?\s*/, "");
    const own = l.match(new RegExp(`^\\s*(?:-\\s+)?(?:\\w+-)*${key}:(?=\\s|$)\\s*(.*?)\\s*(?:\\s#.*)?$`));
    if (own) { const v = bare(own[1].replace(/\s*[,}]+$/, "")); if (v) add(v, joined); }
    else if (/^[[{]/.test(value)) {
      // One pattern walks the map key by key, so a quoted value is consumed whole and never searched.
      for (const m of value.matchAll(/[{,]\s*([\w-]+):[ \t]*("[^"]*"|'[^']*'|[^,{}]*)/g))
        if (named(m[1]) && m[2].trim()) add(bare(m[2].replace(/\]+\s*$/, "")), joined);
    }
  };
  const lines = fm.split("\n");
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    // The key's own column: under `- note: |`, a sibling `at:` sits there and is not part of the text.
    const indent = l.match(/^\s*(?:-\s+)?/)[0].length;
    if (folded >= 0 && (!l.trim() || indent > folded)) continue;
    folded = -1;
    if (/:\s*[>|][+-]?\d*\s*$/.test(l)) { folded = indent; continue; }
    read(l);
    // A flow map or list split over several lines is also read whole. This only adds findings: every line is
    // still read on its own, so a wrong join can never hide one.
    if (/^\s*(?:-\s+)?(?:[\w-]+:\s*)?[[{]/.test(l)) {
      let depth = open(l);
      let whole = uncommented(l).trimEnd();
      for (let j = i + 1; depth > 0 && j < lines.length; j++) {
        const next = uncommented(lines[j]);
        if (next.trim() && next.length - next.trimStart().length <= indent && !/^\s*[\]}]/.test(next)) break;
        depth += open(next);
        whole += ` ${next.trim()}`;
        if (depth <= 0) read(whole, true);
      }
    }
  }
  return out;
};

const describe = (src) => {
  const fm = src === null ? null : frontmatter(src);
  return fm && scalar(fm, "description");
};

const norm = (s) => s.replace(/^["']|["']$/g, "").replace(/\s+/g, " ").trim();

/**
 * §8. An index carries no frontmatter, except that a bundle-root index.md MAY carry
 * an `okf_version` key. Its body groups concepts under headings. Entries SHOULD
 * repeat the linked concept's own description — checked here for both the bullet form
 * the spec illustrates and the table form this bundle uses, since §8 constrains the
 * entry, not its markup.
 */
const checkIndex = (rel, src) => {
  const isRoot = rel === "index.md";
  const fm = frontmatter(src);
  if (fm !== null) {
    const keys = fm.split("\n").map((l) => l.match(/^([A-Za-z_][\w-]*):/)).filter(Boolean).map((m) => m[1]);
    if (!isRoot)
      fails.push(`${rel}: index files contain no frontmatter; only a bundle-root index.md may (§8)`);
    else
      for (const k of keys)
        if (k !== "okf_version")
          fails.push(`${rel}: bundle-root index.md may carry 'okf_version' and nothing else, found '${k}' (§8)`);
  }
  const body = fm === null ? src : src.slice(fence(src).index + 4);
  if (!/^#{1,6} \S/m.test(body))
    fails.push(`${rel}: index body has no section heading (§8)`);

  const dir = dirname(join(ROOT, rel));
  const entry = (target, text) => {
    if (!target.endsWith(".md")) return;                  // §8 entries may point at data or subdirectories
    const abs = [join(dir, target), join(ROOT, target)].find(existsSync);
    if (!abs) return;                                     // §11: a consumer MUST NOT reject over broken cross-links
    const want = describe(read(abs));
    if (want && norm(want) !== norm(text))
      warns.push(`${rel}: entry '${target}' does not carry that concept's own description (§8 recommended)`);
  };
  for (const l of body.split("\n")) {
    const bullet = l.match(/^\s*[*-]\s*\[[^\]]*\]\(([^)]+)\)\s*[-–—]\s*(.+?)\s*$/);
    if (bullet) { entry(bullet[1], bullet[2]); continue; }
    const row = l.match(/^\|\s*`([^`]+)`\s*\|\s*([^|]+?)\s*\|/);
    if (row) entry(row[1], row[2]);
  }
};

// A heading is "trying to be a date" when it holds a month with a number, numbers joined like a date,
// or is a bare year. A port, an ADR number or a version is none of these.
// Whole month names and their short forms only: `Decision 3` and `Marathon 2` are not dates.
const MONTH = "(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\\b\\.?";
const DAY = "(?:st|nd|rd|th)?";
const LOOKS_DATED = new RegExp(
  `\\b(19|20)\\d\\d[-/.]\\d{1,2}\\b|\\b\\d{1,2}[./]\\d{1,2}[./](\\d\\d){1,2}\\b|\\b\\d{1,2}/\\d{1,2}\\b` +
  `|\\b${MONTH}\\s+\\d{1,4}${DAY}\\b|\\b\\d{1,2}${DAY}\\s+${MONTH}(\\s|,|$)` +
  `|\\b(19|20)\\d\\d(0[1-9]|1[0-2])(0[1-9]|[12]\\d|3[01])\\b|(19|20)\\d\\d\\s*年|^(19|20)\\d\\d$`, "i");

/** §9. A log carries no frontmatter, and its date headings MUST be ISO 8601 YYYY-MM-DD. */
const checkLog = (rel, src) => {
  if (frontmatter(src) !== null)
    fails.push(`${rel}: log files contain no frontmatter (§9)`);
  for (const l of src.split("\n")) {
    const h = l.match(/^#{1,6}\s+(.+?)\s*$/);
    // Only headings that are trying to be dates are in scope; a prose heading is not
    // a malformed date. `Aug 28 2026`, `28/08/2026` and `2026-8-28` all are.
    if (h && LOOKS_DATED.test(h[1]) && !isDate(h[1]))
      fails.push(`${rel}: date heading '${h[1]}' is not ISO 8601 YYYY-MM-DD (§9)`);
  }
};

// `claim_level` (ruled 2026-10-26, tools/README.md, the ladder): the LOWEST rung a Tool page's claims
// stand on. Its shape is checked; its presence is only COUNTED, on one line, because 29 warnings would
// bury the 10 that already exist. It is deliberately not named `verified:` - a `verified:` key is
// read elsewhere as a trust signal, and a key that promotes itself by presence is the defect #48 names.
const CLAIM = new Set(["documented", "listed", "run", "reproduced"]);
let toolPages = 0, claimed = 0;

const pages = walk(ROOT);
for (const abs of pages) {
  const rel = relative(ROOT, abs).split("\\").join("/");
  const base = rel.split("/").pop();
  const src = read(abs);
  if (src === null) continue;                             // named in `unreadable`

  if (RESERVED.has(base)) {                               // §3.1 reserved, §8/§9 shape
    reserved++;
    if (base === "index.md") checkIndex(rel, src); else checkLog(rel, src);
    continue;
  }
  if (base.toLowerCase() === "index.md") {                // §3.1 is case-sensitive
    fails.push(`${rel}: reserved name is lowercase 'index.md' (§3.1); this file is a concept document to a strict consumer and has no frontmatter`);
    continue;
  }
  concepts++;
  const fm = frontmatter(src);
  if (fm === null) { fails.push(`${rel}: no parseable YAML frontmatter block (§4.1, conformance 1)`); continue; }

  const type = scalar(fm, "type");
  if (!type) fails.push(`${rel}: no non-empty 'type' (§4.1, conformance 2)`);
  if (!scalar(fm, "title")) warns.push(`${rel}: no 'title' (§4.1 recommended)`);
  if (!scalar(fm, "description")) warns.push(`${rel}: no 'description' (§4.1 recommended)`);

  for (const at of keyed(fm, "at")) {
    if (!isTimestamp(at))
      fails.push(`${rel}: timestamp '${at}' is not ISO 8601 with an explicit UTC offset (§5)`);
  }
  const st = fm.match(/^status:[ \t]*(\S+)/m);
  if (st && !["draft", "stable", "deprecated"].includes(st[1]))
    fails.push(`${rel}: status '${st[1]}' is not draft|stable|deprecated (§5.4)`);

  // Actor vocabulary, ruled 2026-09-06: generated.by names WHOEVER PRODUCED THE TEXT —
  // `agent:ge-<role>` where an instance wrote it, `human:<id>` only where the Composer
  // authored the words, `process:<name>` where a script emitted it.
  //
  // ⚠️ This checks the SHAPE and can never check the CLAIM. It cannot know whether a
  // human really wrote a page — which is the failure it was built after: 74 of 80 pages
  // said `human:jkornobis` and instances had written most of them. What it does catch is
  // the field drifting back out of the vocabulary into a prose name, which is how two of
  // them stayed wrong for four days.
  if (type && /^Tool\b/.test(type)) toolPages++;
  const cl = fm.match(/^claim_level:[ \t]*(\S+)/m);
  if (cl) {
    claimed++;
    if (!CLAIM.has(cl[1]))
      fails.push(`${rel}: claim_level '${cl[1]}' is not documented|listed|run|reproduced (tools/README.md, the ladder)`);
  }
  const gen = block(fm, "generated");
  const by = gen && actorOf(gen);
  if (!by) warns.push(`${rel}: no 'generated.by' actor (§4.1 recommended, actor vocabulary 2026-09-06)`);
  else if (ACTOR_LEGACY.has(by))
    warns.push(`${rel}: generated.by '${by}' is the pre-2026-09-06 form naming a chair, not an instance; not rewritten, because the instance is not recoverable`);
  else if (!ACTOR.test(by))
    fails.push(`${rel}: generated.by '${by}' is not human:<id> | agent:ge-<role> | process:<name> (actor vocabulary, ruled 2026-09-06)`);
}

// ── Coverage: the index against the disk ────────────────────────────────────────────
//
// ⚠️ A page on disk with no row is NOT always a defect. `protocols/library-conventions.md`
// ruled 2026-09-01 that removing a row RETIRES a page while the file and its history stay.
// What this check refuses is the case nothing can tell apart from it: a row deleted by
// accident. Measured 2026-09-02 — `tools/storybook.md` de-listed, the file kept, and both
// gates stayed green. So a retirement is now declared where OKF already has the word for
// it, `status: deprecated` (§5.4), and the reason travels in the commit that de-lists it.
const UNLISTED = new Map([
  ["index.md", "the index itself"],
  ["CLAUDE.md", "the leading instance's floor, loaded and never fetched; index.md says why it is not listed"],
  ["README.md", "the forge's landing page for a visitor; the index quotes it and does not route to it"],
]);
const fmOf = (rel) => frontmatter(read(join(ROOT, rel)) ?? "") ?? "";
const field = (fm, k) => (fm.match(new RegExp(`^${k}:[ \\t]*(\\S.*?)\\s*$`, "m")) || [])[1] ?? null;

const indexSrc = (existsSync(join(ROOT, "index.md")) && read(join(ROOT, "index.md"))) || "";
const rows = new Map();                                   // path -> Published date, or null
for (const m of indexSrc.matchAll(/^\|\s*`([^`]+)`\s*\|(.*)\|\s*$/gm)) {
  const last = m[2].split("|").pop().trim();
  rows.set(m[1], isDate(last) ? last : null);
}
for (const t of rows.keys())
  if (!existsSync(join(ROOT, t))) fails.push(`index.md: row '${t}' names no file on disk`);

for (const abs of pages) {
  const rel = relative(ROOT, abs).split("\\").join("/");
  // A wrongly-cased 'Index.md' has already failed for its name; it is not also a page without a row.
  if (UNLISTED.has(rel) || rel.split("/").pop().toLowerCase() === "index.md" || RESERVED.has(rel.split("/").pop())) continue;
  const retired = field(fmOf(rel), "status") === "deprecated";
  if (!rows.has(rel) && !retired)
    fails.push(`${rel}: on disk with no index row — list it, or retire it with 'status: deprecated' (library-conventions: removing a row retires a page)`);
  if (rows.has(rel) && retired)
    fails.push(`${rel}: 'status: deprecated' says retired, and index.md still lists it`);
}

// ── Coverage: the routing card against new rows ─────────────────────────────────────
//
// `start.md` §2 carries the routing card, the FIRST route in since 2026-09-10 (8e8d9d3).
// It is keyed by the moment a page is needed, which is judgement, so it stays authored —
// generating it from frontmatter was proposed and refused on #145. What drifted was never
// a wrong row; it was a new page with NO row and nobody deciding that: measured, ten rows
// dated on or after that day with neither. So a row dated since then must have a card row,
// or its page must say `card: none` (the index is its route) or `card: <path>` (a card row
// routes to it — the Figma router, say). Rows dated before are the card's own starting set.
const CARD_SINCE = "2026-09-10";
const startSrc = (existsSync(join(ROOT, "start.md")) && read(join(ROOT, "start.md"))) || "";
const cardTable = startSrc.split(/^### The routing card/m)[1]?.split(/^## /m)[0] ?? "";
const card = new Set([...cardTable.matchAll(/^\|[^|\n]+\|\s*`([^`]+\.md)`/gm)].map((m) => m[1]));
if (!card.size) fails.push("start.md: no routing card found under '### The routing card'");

for (const [t, date] of rows) {
  if (!t.endsWith(".md") || card.has(t) || !existsSync(join(ROOT, t))) continue;
  const decl = field(fmOf(t), "card");
  if (decl === "none") continue;
  if (decl !== null) {
    if (!card.has(decl)) fails.push(`${t}: 'card: ${decl}' names a page with no routing-card row`);
    continue;
  }
  if (date === null || date >= CARD_SINCE)
    fails.push(`${t}: listed ${date ?? "undated"} with no routing-card row and no 'card:' declaration — add a row to start.md keyed by the moment it is needed, or declare 'card: none' / 'card: <page whose row routes to it>'`);
}

fails.push(...unreadable);
const line = (a) => a.forEach((s) => console.log("  " + s));
console.log(`OKF v0.2 — ${concepts} concept documents, ${reserved} reserved`);
console.log(`coverage — ${rows.size} index rows, ${card.size} routing-card rows`);
console.log(`claim_level — ${claimed} of ${toolPages} Tool pages carry it (optional; a router with no findings of its own omits it)\n`);
if (fails.length) { console.log(`✗ ${fails.length} conformance failure(s):`); line(fails); }
else console.log("✓ conformant");
if (warns.length) { console.log(`\n≠ ${warns.length} recommendation(s) unmet:`); line(warns); }
process.exit(fails.length ? 1 : 0);
