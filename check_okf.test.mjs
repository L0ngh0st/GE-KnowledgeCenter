/** Tests for check_okf.mjs, run as the gate is run: a child process in a small bundle on disk (#364). */
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync, chmodSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const GATE = join(dirname(fileURLToPath(import.meta.url)), "check_okf.mjs");
const FM = ['type: Method', 'title: "A page"', 'description: "What it is"', 'card: none',
  'generated: { by: agent:ge-test, at: 2026-01-02T03:04:05+01:00 }'];
const page = (lines = FM) => `---\n${lines.join("\n")}\n---\n\n# A page\n`;
const swap = (key, ...lines) => page([...FM.filter((l) => !l.startsWith(`${key}:`)), ...lines]);

/** Runs the gate on a bundle: one indexed page `a.md`, plus whatever `files` adds or replaces. */
const run = (files = {}, { row = "What it is", before } = {}) => {
  const root = mkdtempSync(join(tmpdir(), "okf-"));
  const all = {
    "index.md": `# Index\n\n| \`a.md\` | ${row} | 2026-01-02 |\n`,
    "start.md": page(['type: Method', 'title: "Start"', 'description: "Entry"', 'card: none', FM[4]])
      + "\n### The routing card\n\n| When | `a.md` |\n",
    "a.md": page(),
    ...files,
  };
  all["index.md"] += "| `start.md` | Entry | 2026-01-02 |\n";
  for (const [name, text] of Object.entries(all)) {
    mkdirSync(dirname(join(root, name)), { recursive: true });
    writeFileSync(join(root, name), text);
  }
  before?.(root);
  const r = spawnSync(process.execPath, [GATE], { cwd: root, encoding: "utf8" });
  spawnSync("chmod", ["-R", "u+rwx", root]);
  rmSync(root, { recursive: true, force: true });
  return { code: r.status, out: r.stdout + r.stderr };
};
const green = (r) => { assert.equal(r.code, 0, r.out); assert.doesNotMatch(r.out, /recommendation/, r.out); };
const red = (r, why) => { assert.equal(r.code, 1, r.out); assert.match(r.out, why); };

test("the base bundle is conformant with no warning", () => green(run()));

test("an unreadable directory is a named failure, not a crash", { skip: process.getuid?.() === 0 }, () => {
  const r = run({ "shut/x.txt": "x" }, { before: (root) => chmodSync(join(root, "shut"), 0) });
  red(r, /✗[\s\S]*shut: unreadable directory/);
});

test("'at:' inside a text value is not a timestamp", () =>
  green(run({ "a.md": swap("title", 'title: "Looking at: things, by: hand}"') })));
test("a quoted timestamp is read without its quotes", () =>
  green(run({ "a.md": swap("generated", 'generated: { by: agent:ge-test, at: "2026-01-02T03:04:05+01:00" }') })));
test("a bad timestamp still fails, in flow and block form", () => {
  red(run({ "a.md": swap("generated", 'generated: { by: agent:ge-test, at: 2026-01-02 }') }), /not ISO 8601/);
  red(run({ "a.md": swap("generated", "generated:", "  by: agent:ge-test", "  at: yesterday") }), /not ISO 8601/);
});
test("a bad timestamp fails inside a list and under a hyphenated key", () => {
  red(run({ "a.md": swap("card", "card: none", "sources: [{ at: yesterday }]") }), /timestamp 'yesterday'/);
  red(run({ "a.md": swap("card", "card: none", "updated-at: yesterday") }), /timestamp 'yesterday'/);
});
test("a block scalar in a list item does not hide its sibling keys", () =>
  red(run({ "a.md": swap("card", "card: none", "sources:", "  - note: |", "      text", "    at: yesterday") }), /timestamp 'yesterday'/));
test("month 13 and 30 February fail", () => {
  for (const day of ["2026-13-01", "2026-02-30"])
    red(run({ "a.md": swap("generated", `generated: { by: agent:ge-test, at: ${day}T03:04:05+01:00 }`) }), /not ISO 8601/);
});

test("'generated.by' is read in block form, with no trailing comma", () =>
  green(run({ "a.md": swap("generated", "generated:", "  by: agent:ge-test", "  at: 2026-01-02T03:04:05+01:00") })));
test("another block's 'by:' does not stand in for generated.by", () => {
  const r = run({ "a.md": swap("generated", 'verified: { by: human:someone }', 'generated: { at: 2026-01-02T03:04:05+01:00 }') });
  assert.match(r.out, /no 'generated\.by' actor/);
});
test("a wrong actor still fails", () =>
  red(run({ "a.md": swap("generated", "generated: { by: Somebody, at: 2026-01-02T03:04:05+01:00 }") }), /is not human:<id>/));

test("a folded description is read whole", () =>
  green(run({ "a.md": swap("description", "description: >", "  What", "  it is") })));
test("'----' does not close the frontmatter", () =>
  red(run({ "a.md": "---\ntype: Method\n----\n\n# A page\n" }), /no parseable YAML frontmatter/));

test("an empty key does not borrow the next line", () => {
  red(run({ "a.md": swap("type", "type:", "other: x") }), /no non-empty 'type'/);
  assert.match(run({ "a.md": swap("title", "title:", "other: x") }).out, /no 'title'/);
});

test("a log heading with four digits that are no date passes", () =>
  green(run({ "log.md": "# Log\n\n## Port 8080 and ADR-1234\n\n## Decision 3\n\n## Marathon 2\n\n## Release 2.0\n\n## 2026-01-02\n" })));
test("a log heading that tries to be a date still fails", () => {
  for (const h of ["Aug 28 2026", "August 28th, 2026", "28th August 2026", "20260828", "2026年8月28日", "28 August 2026", "28/08/2026", "2026-8-28", "2026-13-01", "2026"])
    red(run({ "log.md": `# Log\n\n## ${h}\n` }), /is not ISO 8601 YYYY-MM-DD/);
});

test("'Index.md' is reported once, for its case", () => {
  const r = run({ "sub/Index.md": "# x\n" });
  red(r, /reserved name is lowercase/);
  assert.match(r.out, /✗ 1 conformance failure/);
});

test("an unlisted 'Log.md' still needs an index row", () =>
  red(run({ "sub/Log.md": page() }), /sub\/Log\.md: on disk with no index row/));
test("an unreadable page is a named failure", { skip: process.getuid?.() === 0 }, () =>
  red(run({ "shut.md": page() }, { before: (root) => chmodSync(join(root, "shut.md"), 0) }), /shut\.md: unreadable file/));

test("a flow map split over two lines is still read", () => {
  red(run({ "a.md": swap("generated", "generated: {", "  by: agent:ge-test, at: yesterday }") }), /timestamp 'yesterday'/);
  green(run({ "a.md": swap("generated", "generated: {", "  by: agent:ge-test,", "  at: 2026-01-02T03:04:05+01:00 }") }));
});
test("an unbalanced brace inside a block scalar swallows nothing", () =>
  red(run({ "a.md": swap("card", "card: none", "note: |", "  see: {", "updated-at: yesterday") }), /timestamp 'yesterday'/));
test("a bracket in a comment or a wrapped text hides no later timestamp", () => {
  const bad = ["generated:", "  by: agent:ge-test", "  at: yesterday"];
  red(run({ "a.md": swap("generated", "tags: [a, b]  # see {x", ...bad) }), /timestamp 'yesterday'/);
  red(run({ "a.md": swap("generated", "note: text", "  [to be reproduced, see", ...bad) }), /timestamp 'yesterday'/);
});
test("a split list, with blank and comment lines inside, is read", () =>
  red(run({ "a.md": swap("card", "card: none", "sources: [", "  # a { comment", "", "  { at: yesterday }", "]") }), /timestamp 'yesterday'/));
test("a comment inside a split generated map does not hide its actor", () =>
  green(run({ "a.md": swap("generated", "generated: {  # was {", "  by: agent:ge-test, at: 2026-01-02T03:04:05+01:00", "}") })));
test("a nested 'by:' after generated's own is not the actor", () =>
  green(run({ "a.md": swap("generated", "generated:", "  by: agent:ge-test", "  review:", "    by: Somebody", "  at: 2026-01-02T03:04:05+01:00") })));
test("a nested 'by:' alone is no actor: a warning, not a failure", () => {
  const r = run({ "a.md": swap("generated", "generated:", "  review:", "    by: Somebody", "  at: 2026-01-02T03:04:05+01:00") });
  assert.equal(r.code, 0, r.out);
  assert.match(r.out, /a\.md: no 'generated\.by' actor/);
});
test("in flow form a longer key ending in 'by' is not 'by'", () => {
  for (const key of ["x.by", "x/by", "x+by", "reviewed-by"])
    green(run({ "a.md": swap("generated", `generated: { ${key}: Somebody, by: agent:ge-test, at: 2026-01-02T03:04:05+01:00 }`) }));
});
test("a quoted 'by' key is read, in flow and block form", () => {
  const at = "2026-01-02T03:04:05+01:00";
  for (const key of ['"by"', "'by'"]) {
    red(run({ "a.md": swap("generated", `generated: { ${key}: Somebody, at: ${at} }`) }), /'Somebody' is not human:<id>/);
    red(run({ "a.md": swap("generated", "generated:", `  ${key}: Somebody`, `  at: ${at}`) }), /'Somebody' is not human:<id>/);
    green(run({ "a.md": swap("generated", `generated: { ${key}: agent:ge-test, at: ${at} }`) }));
  }
});
test("in flow form a key with a space before 'by' is not 'by'", () =>
  green(run({ "a.md": swap("generated", "generated: { x by: Somebody, by: agent:ge-test, at: 2026-01-02T03:04:05+01:00 }") })));
test("a quoted key is read like a plain one, at any depth", () => {
  for (const q of ['"', "'"]) {
    const k = (name) => `${q}${name}${q}`;
    red(run({ "a.md": swap("generated", "generated:", "  by: agent:ge-test", `  ${k("at")}: yesterday`) }), /timestamp 'yesterday'/);
    red(run({ "a.md": swap("card", "card: none", `sources: [{ ${k("at")}: yesterday }]`) }), /timestamp 'yesterday'/);
    red(run({ "a.md": swap("card", "card: none", `${k("status")}: finished`) }), /status 'finished'/);
    green(run({ "a.md": swap("type", `${k("type")}: Method`) }));
  }
});
test("a quoted word inside a value is not a key", () =>
  green(run({ "a.md": swap("title", `title: "x, 'at': yesterday"`) })));
test("a quoted key is read in a list item, for card and claim_level, and in the root index", () => {
  red(run({ "a.md": swap("card", "card: none", "sources:", '  - "at": yesterday') }), /timestamp 'yesterday'/);
  red(run({ "a.md": swap("card", "card: none", '"claim_level": guessed') }), /claim_level 'guessed'/);
  green(run({ "a.md": swap("card", '"card": none') }));
  red(run({ "index.md": '---\n"other": 1\n---\n\n# Index\n\n| `a.md` | What it is | 2026-01-02 |\n| `start.md` | Entry | 2026-01-02 |\n' }), /found 'other'/);
});
test("a description's own quoted words are compared as written", () =>
  green(run({ "a.md": swap("description", "description: >", '  "Why": because') }, { row: '"Why": because' })));
test("an escaped quote does not end a value", () =>
  green(run({ "a.md": swap("card", "card: none", 'sources: [{ note: "x \\", \\"at\\": yesterday" }]') })));
test("'~' and 'null' are words to check, not nothing", () => {
  red(run({ "a.md": swap("card", "card: none", "updated-at: ~") }), /timestamp '~'/);
  red(run({ "a.md": swap("status", "status: null") }), /status 'null'/);
  green(run({ "a.md": swap("status", "status:") }));
});
test("a list item's sibling key is read after a map with a wrapped text", () =>
  red(run({ "a.md": swap("sources", "sources:", '  - ref: { note: "a {', '      b" }', "    at: yesterday") }), /timestamp 'yesterday'/));
test("a header that is not valid YAML fails by name, whatever it hides", () => {
  for (const lines of [
    ["sources: {", "  at: yesterday"],
    ["sources:", "- ref: [it's]  # it's {", "    at: yesterday", "  note: ]"],
    ["card: none"],                                       // the same key twice
    ["updated: {", "  by: agent:ge-test", "  at: yesterday }"],   // a missing comma
  ])
    red(run({ "a.md": swap("sources", ...lines) }), /a\.md: header is not valid YAML/);
  red(run({ "index.md": '---\nokf_version: [\n---\n\n# Index\n\n| `a.md` | What it is | 2026-01-02 |\n| `start.md` | Entry | 2026-01-02 |\n' }), /index\.md: header is not valid YAML/);
});
test("a '#' inside a quoted actor is kept", () =>
  red(run({ "a.md": swap("generated", "generated:", '  by: "agent:ge # test"  # who', "  at: 2026-01-02T03:04:05+01:00") }), /'agent:ge # test' is not/));
test("only generated's own 'by' is the actor", () => {
  const at = "at: 2026-01-02T03:04:05+01:00";
  green(run({ "a.md": swap("generated", `generated: { reviewed-by: Somebody, by: agent:ge-test, ${at} }`) }));
  green(run({ "a.md": swap("generated", "generated:", "  review:", "    by: Somebody", "  by: agent:ge-test", `  ${at}`) }));
  green(run({ "a.md": swap("generated", `generated: { review: { by: Somebody }, by: agent:ge-test, ${at} }`) }));
});

test("status is one of three", () => red(run({ "a.md": swap("status", "status: final") }), /status 'final' is not/));
test("claim_level is a rung of the ladder", () => red(run({ "a.md": swap("claim_level", "claim_level: verified") }), /claim_level 'verified' is not/));
test("a listed page needs a card row or a 'card:' that leads to one", () => {
  red(run({ "a.md": page(), "b.md": swap("card"), "index.md": "# Index\n\n| `a.md` | What it is | 2026-01-02 |\n| `b.md` | What it is | 2026-09-10 |\n" }), /b\.md: listed 2026-09-10 with no routing-card row/);
  red(run({ "a.md": page(), "b.md": swap("card", "card: nowhere.md"), "index.md": "# Index\n\n| `a.md` | What it is | 2026-01-02 |\n| `b.md` | What it is | 2026-09-10 |\n" }), /'card: nowhere\.md' names a page with no routing-card row/);
});
test("a retired page needs no row, and must not keep one", () => {
  green(run({ "old.md": swap("status", "status: deprecated") }));
  red(run({ "a.md": swap("status", "status: deprecated") }), /says retired, and index\.md still lists it/);
});
test("a row naming no file fails", () =>
  red(run({ "index.md": "# Index\n\n| `a.md` | What it is | 2026-01-02 |\n| `gone.md` | x | 2026-01-02 |\n" }), /row 'gone\.md' names no file/));
test("a root index may carry 'okf_version' and nothing else", () => {
  const rows = "# Index\n\n| `a.md` | What it is | 2026-01-02 |\n";
  green(run({ "index.md": `---\nokf_version: 0.2\n---\n${rows}` }));
  red(run({ "index.md": `---\ntitle: x\n---\n${rows}` }), /found 'title'/);
});
test("CRLF line endings read the same", () => green(run({ "a.md": page().replace(/\n/g, "\r\n") })));

test("warnings stay warnings: ruled 2026-12-12, ADR-421", () => {
  const r = run({}, { row: "Another description" });
  assert.equal(r.code, 0, r.out);
  assert.match(r.out, /1 recommendation\(s\) unmet/);
});

test("a sub-folder index carries no frontmatter", () =>
  red(run({ "sub/index.md": "---\nokf_version: 0.2\n---\n\n# Sub\n" }), /only a bundle-root index\.md may/));
test("an index body needs a heading", () =>
  red(run({ "sub/index.md": "No heading here.\n" }), /index body has no section heading/));
test("a log carries no frontmatter", () =>
  red(run({ "log.md": `---\n${FM.join("\n")}\n---\n\n# Log\n` }), /log files contain no frontmatter/));
test("a start page without its routing card fails", () =>
  red(run({ "start.md": page(['type: Method', 'title: "Start"', 'description: "Entry"', 'card: none', FM[4]]) }),
    /no routing card found/));
test("the old actor name warns and does not fail", () => {
  const r = run({ "a.md": swap("generated", "generated: { by: agent:agile-facilitator, at: 2026-01-02T03:04:05+01:00 }") });
  assert.equal(r.code, 0, r.out);
  assert.match(r.out, /recommendation/);
  assert.match(r.out, /agent:agile-facilitator/);
});
test("an undated row needs a routing-card row or a declaration", () =>
  red(run({ "index.md": "# Index\n\n| `a.md` | What it is | soon |\n", "a.md": swap("card"),
    "start.md": page(['type: Method', 'title: "Start"', 'description: "Entry"', 'card: none', FM[4]])
      + "\n### The routing card\n\n| When | `start.md` |\n" }), /a\.md: listed undated/));
test("an empty header fails for its missing type, and a list header as not a list of keys", () => {
  red(run({ "a.md": "---\n\n---\n\n# A page\n" }), /a\.md: no non-empty 'type'/);
  red(run({ "a.md": "---\n- a\n---\n\n# A page\n" }), /a\.md: header is not valid YAML \(not a list of keys\)/);
});
