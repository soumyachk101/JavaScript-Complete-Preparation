/* =============================================================
   08-Strings / 07-comparison-and-unicode / Q05
   ============================================================= */

// ---- QUESTION ----
// What does localeCompare return, and what do the three possible values mean?

// ---- EXPLANATION ----
// localeCompare returns a number — negative means the calling string comes
// first, 0 means both are in the same position, positive means the calling
// string comes after.
// There's no guarantee of an exact -1/1, only the sign is guaranteed — so
// writing result < 0 is safer than result === -1.
// It doesn't compare by code unit; it follows language rules instead.

// ---- CODE ----
const nameAmit = "Amit";
const nameBimal = "Bimal";

console.log("Amit vs Bimal ->", nameAmit.localeCompare(nameBimal));
console.log("Bimal vs Amit ->", nameBimal.localeCompare(nameAmit));
console.log("Amit vs Amit ->", nameAmit.localeCompare(nameAmit));

const comparisonResult = nameAmit.localeCompare(nameBimal);
console.log("safe check -> Amit comes first?", comparisonResult < 0);

console.log("locale aware -> apple vs Zebra ->", "apple".localeCompare("Zebra"));
console.log("code unit way -> apple < Zebra ->", "apple" < "Zebra");

// ---- OUTPUT ----
// Amit vs Bimal -> -1
// Bimal vs Amit -> 1
// Amit vs Amit -> 0
// safe check -> Amit comes first? true
// locale aware -> apple vs Zebra -> -1
// code unit way -> apple < Zebra -> false

// ---- ANSWER ----
// Negative = comes first, 0 = same, positive = comes after.
// Check the sign (< 0), don't rely on an exact -1.
