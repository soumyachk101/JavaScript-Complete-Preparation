/* =============================================================
   08-Strings / 02-search-methods / Q09
   ============================================================= */

// ---- QUESTION ----
// How can you collect the positions of every occurrence of a word using indexOf() in a loop?

// ---- BEKKHA (Bangla) ----
// indexOf() ek bar-e ekta match dey, tai loop chaliye porer bar theke khujte hoy.
// Protibar next search fromIndex hoy currentIndex + 1 (ba word length).
// Trap: fromIndex na barale same index bar bar ashbe ar infinite loop hobe.
// Loop thame jokhon indexOf() -1 return kore -- setai stop condition.

// ---- CODE ----
const noticeText = "buy one get one free one time";
const searchWord = "one";
const foundPositions = [];

let currentIndex = noticeText.indexOf(searchWord);
while (currentIndex !== -1) {
  foundPositions.push(currentIndex);
  currentIndex = noticeText.indexOf(searchWord, currentIndex + searchWord.length);
}

console.log("text ->", noticeText);
console.log("all positions ->", foundPositions);
console.log("total found ->", foundPositions.length);

// ---- OUTPUT ----
// text -> buy one get one free one time
// all positions -> [ 4, 12, 21 ]
// total found -> 3

// ---- UTTOR (short answer) ----
// Loop-e fromIndex barate barate indexOf() dako; -1 pele thamo.
