import assert from "node:assert/strict";
import { test } from "node:test";
import { getPage, getVisibleRange } from "./visibleRange.ts";

const LIST = { width: 1043, itemWidth: 355.67, gap: 24, itemCount: 7 };

test("the range follows the scroll position and stops at the last item", () => {
  assert.deepEqual(getVisibleRange({ ...LIST, scrolled: 0 }), { first: 1, last: 3 });
  assert.deepEqual(getVisibleRange({ ...LIST, scrolled: 1067 }), { first: 4, last: 6 });
  assert.deepEqual(getVisibleRange({ ...LIST, scrolled: 1423 }), { first: 5, last: 7 });
});

test("a narrow or short list still gives a sensible range", () => {
  assert.deepEqual(getVisibleRange({ ...LIST, width: 300, itemWidth: 324, scrolled: 324 }), { first: 2, last: 2 });
  assert.deepEqual(getVisibleRange({ ...LIST, itemCount: 2, scrolled: 0 }), { first: 1, last: 2 });
  assert.deepEqual(getVisibleRange({ ...LIST, width: 0, itemWidth: 0, scrolled: 0 }), { first: 1, last: 0 });
});

test("the last page counts even when it is not full", () => {
  assert.deepEqual(getPage({ first: 1, last: 2 }, 5), { page: 1, pageCount: 3 });
  assert.deepEqual(getPage({ first: 4, last: 5 }, 5), { page: 3, pageCount: 3 });
  assert.deepEqual(getPage({ first: 1, last: 0 }, 0), { page: 0, pageCount: 0 });
});
