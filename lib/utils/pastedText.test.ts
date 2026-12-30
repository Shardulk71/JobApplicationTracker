import assert from "node:assert/strict";
import { test } from "node:test";
import { cleanPastedText, getPastedTextError } from "./pastedText.ts";

test("pasted text must be text, not blank and not too long", () => {
  assert.equal(getPastedTextError(null, "your resume", 5), "Paste your resume first");
  assert.equal(getPastedTextError("  \n ", "your resume", 5), "Paste your resume first");
  assert.equal(getPastedTextError(" 12345 ", "your resume", 5), undefined);
  assert.equal(getPastedTextError("123456", "your resume", 5), "This is too long. Paste only your resume");
});

test("characters the database or our patterns cannot use are removed", () => {
  assert.equal(cleanPastedText(" one\0\r\ntwo\n"), "one\ntwo");
  assert.equal(cleanPastedText("Con\uFB01gured\u200B re\u00ADports"), "Configured reports");
});
