/* =============================================================
   08-Strings / 07-comparison-and-unicode / Q09
   ============================================================= */

// ---- QUESTION ----
// Why is the string "10" considered less than the string "9"?

// ---- EXPLANATION ----
// Strings are compared digit by digit, not as a number's value.
// "10"'s first character is "1" (49) and "9"'s first character is "9"
// (57), so "10" comes first — the length doesn't matter.
// This trap shows up when sorting version numbers or file names; the fix
// is to use numeric: true, or convert to numbers before comparing.

// ---- CODE ----
console.log("string compare -> '10' < '9' ->", "10" < "9");
console.log("number compare -> 10 < 9 ->", 10 < 9);

const fileLabels = ["item2", "item10", "item1", "item20"];
console.log("default sort ->", [...fileLabels].sort().join(", "));

const numericSorted = [...fileLabels].sort((leftLabel, rightLabel) =>
  leftLabel.localeCompare(rightLabel, "en", { numeric: true })
);
console.log("numeric-aware sort ->", numericSorted.join(", "));

// ---- OUTPUT ----
// string compare -> '10' < '9' -> true
// number compare -> 10 < 9 -> false
// default sort -> item1, item10, item2, item20
// numeric-aware sort -> item1, item2, item10, item20

// ---- ANSWER ----
// Strings compare digit by digit, so "1" < "9" means "10" < "9".
// Use numeric: true in localeCompare to get the correct order.
