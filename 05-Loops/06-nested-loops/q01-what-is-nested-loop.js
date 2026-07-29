/* =============================================================
   05-Loops / 06-nested-loops / Q01
   ============================================================= */

// ---- QUESTION ----
// What is a nested loop and how many times does the inner body run?

// ---- BEKKHA (Bangla) ----
// Loop-er bhitor loop. Baire-r loop-er PROTTEK round-e bhitorer loop PUROTA
// cholé.
// Moot koto bar = outer count x inner count. 3 x 4 = 12 bar.

// ---- CODE ----
let innerRunCount = 0;

for (let outerIndex = 1; outerIndex <= 3; outerIndex++) {
  for (let innerIndex = 1; innerIndex <= 4; innerIndex++) {
    innerRunCount++;
  }
}

console.log("outer chollo: 3 bar");
console.log("inner body chollo:", innerRunCount, "bar (3 x 4)");

// ---- OUTPUT ----
// outer chollo: 3 bar
// inner body chollo: 12 bar (3 x 4)

// ---- UTTOR (short answer) ----
// Inner body cholé outer x inner bar — ekhane 12 bar.
