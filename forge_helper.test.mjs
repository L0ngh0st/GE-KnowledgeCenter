import { test } from "node:test";
import assert from "node:assert/strict";
import { checkRepo, checkNumber, checkTime, parseRemote, Refused } from "./forge_helper.mjs";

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
