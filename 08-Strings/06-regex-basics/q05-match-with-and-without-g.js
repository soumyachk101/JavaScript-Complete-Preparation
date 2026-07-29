/* =============================================================
   08-Strings / 06-regex-basics / Q05
   ============================================================= */

// ---- QUESTION ----
// How does String.prototype.match() behave differently with and without the g flag?

// ---- EXPLANATION ----
// Without g, match() gives a detail object for the first match: [0] the
// full match, [1] the first capture group, and .index for where it was found.
// With g, you only get a flat array of all full-match strings — the
// capture groups and index are all lost.
// Trap: when there's no match, both give null, so a direct [0] access throws a TypeError.

// ---- CODE ----
const logText = "id=12, id=345, id=6";

const singleMatch = logText.match(/id=(\d+)/);
console.log("no-g full match ->", singleMatch[0]);
console.log("no-g group 1    ->", singleMatch[1]);
console.log("no-g index      ->", singleMatch.index);

const allMatches = logText.match(/id=(\d+)/g);
console.log("with-g array    ->", JSON.stringify(allMatches));
console.log("with-g groups?  ->", allMatches[1]);
console.log("with-g index?   ->", allMatches.index);

console.log("no match at all ->", logText.match(/zebra/));

// ---- OUTPUT ----
// no-g full match -> id=12
// no-g group 1    -> 12
// no-g index      -> 0
// with-g array    -> ["id=12","id=345","id=6"]
// with-g groups?  -> id=345
// with-g index?   -> undefined
// no match at all -> null

// ---- ANSWER ----
// Without g you get a detail object (group + index); with g you only get an array of full matches.
