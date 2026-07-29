/* =============================================================
   08-Strings / 02-search-methods / Q07
   ============================================================= */

// ---- QUESTION ----
// How does the second argument of indexOf() change where the search begins?

// ---- BEKKHA (Bangla) ----
// indexOf(search, fromIndex) fromIndex theke khoja shuru kore.
// Return kintu purota string-er absolute index, slice-er local index noy.
// Trap: onek student bhabe returned index ta fromIndex theke gona -- ta noy.
// Ei behaviour-i loop-e sob occurrence ber korar base.

// ---- CODE ----
const logLine = "error: disk error at sector";

const firstHit = logLine.indexOf("error");
const secondHit = logLine.indexOf("error", firstHit + 1);

console.log("log ->", logLine);
console.log("first error at ->", firstHit);
console.log("second error at ->", secondHit);
console.log("third error at ->", logLine.indexOf("error", secondHit + 1));

// ---- OUTPUT ----
// log -> error: disk error at sector
// first error at -> 0
// second error at -> 12
// third error at -> -1

// ---- UTTOR (short answer) ----
// fromIndex theke search chole, kintu index purno string-er hisebe absolute thake.
