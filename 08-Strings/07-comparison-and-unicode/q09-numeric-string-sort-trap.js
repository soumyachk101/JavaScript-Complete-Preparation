/* =============================================================
   08-Strings / 07-comparison-and-unicode / Q09
   ============================================================= */

// ---- QUESTION ----
// Why is the string "10" considered less than the string "9"?

// ---- BEKKHA (Bangla) ----
// String compare digit by digit hoy, number value hisebe noy.
// "10"-er prothom char "1" (49) ar "9"-er prothom char "9" (57),
// tai "10" age chole ashe - length matter kore na.
// Version number ba file name sort korte gele ei trap ashe;
// solution holo numeric: true option ba number-e convert kore compare.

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

// ---- UTTOR (short answer) ----
// String-e digit by digit compare hoy, tai "1" < "9" mane "10" < "9".
// localeCompare-e numeric: true dile thik order pabe.
