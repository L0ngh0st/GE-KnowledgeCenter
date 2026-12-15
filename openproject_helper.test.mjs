import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { checkProject, checkId, checkUrl, readEnv, Refused } from "./openproject_helper.mjs";

test("a project is an identifier or a number, never a path or an option", () => {
  for (const ok of ["grand-ensemble", "ge_scratch", "6"]) assert.equal(checkProject(ok), ok);
  for (const bad of ["", "-x", "a/b", "a b", "a;b", "../x", "a?b=c", "x\n"]) assert.throws(() => checkProject(bad), Refused);
});
test("an id is digits only", () => {
  assert.equal(checkId("138"), "138");
  for (const bad of ["", "4a", "-1", "1 2", "1/2"]) assert.throws(() => checkId(bad), Refused);
});
test("the address is a plain http(s) host and nothing else", () => {
  assert.equal(checkUrl("https://example.org/"), "https://example.org");
  assert.equal(checkUrl("http://host:8080"), "http://host:8080");
  for (const bad of ["", "ftp://x", "https://u:p@host", "https://host/path", "host"]) assert.throws(() => checkUrl(bad), Refused);
});
test("an env file is read by name, with quotes and export tolerated", () => {
  const e = readEnv('# c\nOPENPROJECT_URL="https://h.example"\nexport OPENPROJECT_TOKEN=abc\n');
  assert.deepEqual(e, { OPENPROJECT_URL: "https://h.example", OPENPROJECT_TOKEN: "abc" });
});
test("the file sends no method but GET", () => {
  const src = fs.readFileSync(new URL("./openproject_helper.mjs", import.meta.url), "utf8");
  const methods = [...src.matchAll(/method:\s*"([A-Z]+)"/g)].map((m) => m[1]);
  assert.deepEqual(methods, ["GET"]);
  assert.equal(/\b(POST|PATCH|PUT|DELETE)\b/.test(src.replace(/\/\*[\s\S]*?\*\//, "").replace(/\/\/.*$/gm, "")), false);
});
