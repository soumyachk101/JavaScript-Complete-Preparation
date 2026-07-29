/* =============================================================
   07-Arrays / 06-sort-and-reverse / Q02
   ============================================================= */

// ---- QUESTION ----
// Explain, character by character, why the string "10" is considered smaller
// than the string "9" during a default sort.

// ---- BEKKHA (Bangla) ----
// String comparison hoy character by character, bam theke dan dike.
// Prothom character-ei decision hoye jay - baki character dekha-i hoy na.
// "10"-er prothom character "1" (code 49), "9"-er prothom character "9" (code 57).
// 49 < 57, tai "10" < "9" - length ekhane kono bhumika-i rakhe na.
// Ei karone-i default sort()-e 10, 100, 1000 shob 9-er age chole ase.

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
// (auto)

// ---- UTTOR (short answer) ----
// Prothom character-e "1" (49) chhoto "9" (57) theke, tai "10" ase "9"-er age.
// String compare-e length noy, character code age dekha hoy.
