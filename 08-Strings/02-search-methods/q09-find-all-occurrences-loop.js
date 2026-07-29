/* =============================================================
   08-Strings / 02-search-methods / Q09
   ============================================================= */

// ---- QUESTION ----
// How can you collect the positions of every occurrence of a word using indexOf() in a loop?

// ---- EXPLANATION ----
// indexOf() gives one match at a time, so you loop and search again from
// the next position each time.
// Each time, the next fromIndex is currentIndex + 1 (or the word's length).
// The trap: if you don't advance fromIndex, the same index keeps coming up
// and you get an infinite loop.
// The loop stops when indexOf() returns -1 — that's the stop condition.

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

// ---- ANSWER ----
// Keep advancing fromIndex and calling indexOf() in a loop; stop when you get -1.
