/* =============================================================
   08-Strings / 05-split-join-templates / Q06
   ============================================================= */

// ---- QUESTION ----
// Why does splitting text that has double spaces on " " produce empty strings?

// ---- EXPLANATION ----
// Two spaces next to each other means two cuts — with nothing in between,
// so an empty string "" ends up as an element. This is a classic trap,
// because it suddenly inflates the word count. The fix is to split with
// the regex /\s+/, which treats one or more whitespace characters as a single separator.

// ---- CODE ----
const messyLine = "alpha   beta  gamma";
const naiveWords = messyLine.split(" ");
const fixedWords = messyLine.split(/\s+/);

console.log("naive split     :", JSON.stringify(naiveWords));
console.log("naive length    :", naiveWords.length);
console.log("regex split     :", JSON.stringify(fixedWords));
console.log("regex length    :", fixedWords.length);
console.log("empty item count:", naiveWords.filter((word) => word === "").length);

// ---- OUTPUT ----
// naive split     : ["alpha","","","beta","","gamma"]
// naive length    : 6
// regex split     : ["alpha","beta","gamma"]
// regex length    : 3
// empty item count: 3

// ---- ANSWER ----
// Multiple consecutive spaces create "" elements; splitting with /\s+/ fixes the problem.
