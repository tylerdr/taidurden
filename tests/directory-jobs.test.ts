import test from "node:test";
import assert from "node:assert/strict";
import { clinicQuoteJob, drawingRevisionJob, matchingDirectoryJobs } from "../lib/directory-jobs.ts";

test("directory search recognizes the existing buyer task headings and shorter phrases", () => {
  for (const query of [clinicQuoteJob.title, "clinic quotes", "QUOTE clinic"]) {
    assert.deepEqual(matchingDirectoryJobs(query), [clinicQuoteJob]);
  }
  for (const query of [drawingRevisionJob.title, "drawing revisions", "equipment revision"]) {
    assert.deepEqual(matchingDirectoryJobs(query), [drawingRevisionJob]);
  }
  assert.deepEqual(matchingDirectoryJobs("compare"), [clinicQuoteJob, drawingRevisionJob]);
});

test("empty or unrelated searches do not surface task links", () => {
  for (const query of ["", "   ", "?", "clinic drawings", "clinic 東京", "unrelated"]) {
    assert.deepEqual(matchingDirectoryJobs(query), []);
  }
});
