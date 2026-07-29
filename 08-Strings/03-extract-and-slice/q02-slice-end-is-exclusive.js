/* =============================================================
   08-Strings / 03-extract-and-slice / Q02
   ============================================================= */

// ---- QUESTION ----
// Is the end index in slice(start, end) included in the result or not?

// ---- BEKKHA (Bangla) ----
// end index EXCLUSIVE, mane oi index-er character ta result-e ASHE NA.
// Tai slice(0, 3) mane index 0, 1, 2 - total 3 ta character.
// Ekta sohoj niyom: result-er length = end - start.
// Beginner ra prai ekta character beshi/kom pay ei bepar-ta bhule.

// ---- CODE ----
const languageName = "JavaScript";

console.log("slice(0, 3) ->", languageName.slice(0, 3));
console.log("index 3 er character ->", languageName[3], "(result-e nei)");
console.log("result length ->", languageName.slice(0, 3).length, "= end - start =", 3 - 0);

// ---- OUTPUT ----
// slice(0, 3) -> Jav
// index 3 er character -> a (result-e nei)
// result length -> 3 = end - start = 3

// ---- UTTOR (short answer) ----
// end index exclusive, tai length hoy end - start.
