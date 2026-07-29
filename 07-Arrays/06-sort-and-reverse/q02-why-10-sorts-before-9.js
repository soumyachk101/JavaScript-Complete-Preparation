/* =============================================================
   07-Arrays / 06-sort-and-reverse / Q02
   ============================================================= */

// ---- QUESTION ----
// Explain, character by character, why the string "10" is considered smaller
// than the string "9" during a default sort.

// ---- EXPLANATION ----
// String comparison happens character by character, from left to right.
// The decision is made at the very first character - the rest aren't even looked at.
// "10"'s first character is "1" (code 49), "9"'s first character is "9" (code 57).
// 49 < 57, so "10" < "9" - length plays no role here at all.
// This is exactly why, in a default sort(), 10, 100, 1000 all come before 9.

// ---- CODE ----
const leftText = "10";
const rightText = "9";

console.log("Step 1 - leftText < rightText ->", leftText < rightText);
console.log("Step 2 - first char codes ->", leftText.charCodeAt(0), rightText.charCodeAt(0));

const numberLikeTexts = ["9", "10", "100", "25", "3"];
console.log("Step 3 - strings sorted by default ->", [...numberLikeTexts].sort());

const digitCodeTable = ["0", "1", "2", "3", "9"].map(function (singleDigit) {
  return singleDigit + " = " + singleDigit.charCodeAt(0);
});
console.log("Step 4 - digit code table ->", digitCodeTable.join(", "));

console.log("Step 5 - localeCompare('10','9') ->", "10".localeCompare("9"));

// ---- OUTPUT ----
// Step 1 - leftText < rightText -> true
// Step 2 - first char codes -> 49 57
// Step 3 - strings sorted by default -> [ '10', '100', '25', '3', '9' ]
// Step 4 - digit code table -> 0 = 48, 1 = 49, 2 = 50, 3 = 51, 9 = 57
// Step 5 - localeCompare('10','9') -> -1

// ---- ANSWER ----
// The first character "1" (49) is smaller than "9" (57), so "10" comes before "9".
// In string comparison, length doesn't matter - character codes are checked first.
