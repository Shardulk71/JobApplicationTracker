import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { SAMPLE_JOBS } from "./sampleData.ts";
import { getCopiedJobId, getSampleId } from "./sampleLinks.ts";

test("the copy script gives each sample job its linked ID", () => {
  const script = readFileSync("supabase/scripts/copy_sample_jobs.sql", "utf8");
  for (const { id, title } of SAMPLE_JOBS) {
    const copiedId = getCopiedJobId(id);
    assert.ok(copiedId && script.includes(`('${copiedId}', '${title}'`), id);
    assert.equal(getSampleId(copiedId), id);
  }
});

test("a real job is never treated as a sample", () => {
  assert.equal(getSampleId("7d3e8f7a-3a52-4c39-9a51-0c6c5b0f6a11"), undefined);
});
