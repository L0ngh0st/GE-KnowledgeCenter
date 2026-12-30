/** Tests for build_manifest.mjs, run as a child process in a small git repository (#527). */
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const SCRIPT = join(dirname(fileURLToPath(import.meta.url)), "build_manifest.mjs");

test("a page not added to git is named, and --check does not pass", () => {
  const root = mkdtempSync(join(tmpdir(), "manifest-"));
  const sh = (cmd, ...args) => spawnSync(cmd, args, { cwd: root, encoding: "utf8" });
  const run = (...args) => sh(process.execPath, SCRIPT, ...args);
  sh("git", "init", "-q");
  writeFileSync(join(root, "a.md"), "a\n");
  sh("git", "add", "a.md");
  run();
  assert.equal(run("--check").status, 0);
  writeFileSync(join(root, "b.md"), "b\n");
  assert.match(run().stdout, /b\.md \(not added to git/);
  const r = run("--check");
  assert.equal(r.status, 1, r.stdout);
  assert.match(r.stdout, /b\.md \(not added to git/);
  assert.doesNotMatch(r.stdout, /✓/);
  sh("git", "add", "b.md");
  run();
  assert.equal(run("--check").status, 0);
  rmSync(root, { recursive: true, force: true });
});
