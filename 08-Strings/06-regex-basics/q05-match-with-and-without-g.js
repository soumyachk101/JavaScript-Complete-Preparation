/* =============================================================
   08-Strings / 06-regex-basics / Q05
   ============================================================= */

// ---- QUESTION ----
// How does String.prototype.match() behave differently with and without the g flag?

// ---- BEKKHA (Bangla) ----
// g chara match() prothom match-er detail object dey: [0] full match,
// [1] first capture group, .index kothay peyeche.
// g dile shudhu shob full-match string-er ekta flat array dey - capture
// group ar index sob hariye jay.
// Trap: kono match na pele dutai null dey, tai direct [0] korle TypeError.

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
// placeholder

// ---- UTTOR (short answer) ----
// g chara detail object (group + index), g diye shudhu full-match string array.
