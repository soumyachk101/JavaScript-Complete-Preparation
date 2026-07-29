/* =============================================================
   08-Strings / 07-comparison-and-unicode / Q14
   ============================================================= */

// ---- QUESTION ----
// Why does split("") break an emoji apart while the spread operator keeps it whole?

// ---- EXPLANATION ----
// split("") cuts the string treating it as code units, so a surrogate pair
// breaks into two half-characters — printing it shows a broken box.
// Spread [...text] uses the string's iterator, and that iterator works on
// code points — so the emoji stays as one piece.
// This difference is exactly the root of bugs when reversing or shuffling text.

// ---- CODE ----
const partyText = "Hi\u{1F389}";
console.log("text ->", partyText);

const splitPieces = partyText.split("");
console.log("split('') count ->", splitPieces.length);
console.log("split('') last piece code ->", splitPieces[splitPieces.length - 1].charCodeAt(0));

const spreadPieces = [...partyText];
console.log("spread count ->", spreadPieces.length);
console.log("spread last piece ->", spreadPieces[spreadPieces.length - 1]);
console.log("spread last piece code point ->", spreadPieces[spreadPieces.length - 1].codePointAt(0));

console.log("safe reverse ->", [...partyText].reverse().join(""));

// ---- OUTPUT ----
// text -> Hi🎉
// split('') count -> 4
// split('') last piece code -> 57225
// spread count -> 3
// spread last piece -> 🎉
// spread last piece code point -> 127881
// safe reverse -> 🎉iH

// ---- ANSWER ----
// split("") cuts by code unit, so an emoji breaks apart.
// [...text] uses the iterator based on code points, so the emoji stays whole.
