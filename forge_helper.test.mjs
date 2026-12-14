import { test } from "node:test";
import assert from "node:assert/strict";
import { checkRepo, checkNumber, checkTime, parseRemote, checkBranch, checkLead, readBody, Refused } from "./forge_helper.mjs";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

test("a repository name is a plain name and nothing else", () => {
  assert.equal(checkRepo("GE-KnowledgeCenter"), "GE-KnowledgeCenter");
  for (const bad of ["..", ".", "a/b", "a b", "a;b", "", "../x", "x\n"]) assert.throws(() => checkRepo(bad), Refused);
});
test("a number is digits only", () => {
  assert.equal(checkNumber("435"), "435");
  for (const bad of ["", "4a", "-1", "1 2", "1;2"]) assert.throws(() => checkNumber(bad), Refused);
});
test("a time is ISO and parses", () => {
  assert.equal(checkTime("2026-12-14T08:00"), "2026-12-14T08:00");
  for (const bad of ["yesterday", "2026-13-45", "", "2026"]) assert.throws(() => checkTime(bad), Refused);
});
test("the remote gives an address and an owner, or is refused", () => {
  assert.deepEqual(parseRemote("http://host:3080/owner/Repo.git"), { api: "http://host:3080/api/v1", owner: "owner" });
  assert.deepEqual(parseRemote("https://user@host/owner/Repo"), { api: "https://host/api/v1", owner: "owner" });
  assert.throws(() => parseRemote("not a url"), Refused);
});
test("a branch name is plain, and never starts with a dash", () => {
  assert.equal(checkBranch("fork-1-2026-12-14"), "fork-1-2026-12-14");
  assert.equal(checkBranch("feature/x"), "feature/x");
  for (const bad of ["-x", "a..b", "a b", "a;b", ""]) assert.throws(() => checkBranch(bad), Refused);
});
test("a merge is refused outside the repository the helper lives in", () => {
  assert.equal(checkLead("GE-KnowledgeCenter", "GE-KnowledgeCenter"), "GE-KnowledgeCenter");
  assert.throws(() => checkLead("GE-Workshop", "GE-KnowledgeCenter"), Refused);
});
test("a body file that is empty or blank is refused", () => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), "fh-"));
  const empty = path.join(d, "e.md"), full = path.join(d, "f.md");
  fs.writeFileSync(empty, "  \n"); fs.writeFileSync(full, "hello");
  assert.throws(() => readBody(empty), Refused);
  assert.equal(readBody(full), "hello");
});
