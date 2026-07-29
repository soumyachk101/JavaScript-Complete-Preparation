/* =============================================================
   07-Arrays / 05-reduce / Q18
   ============================================================= */

// ---- QUESTION ----
// What is the correct way to compute an average with reduce(), and why is dividing inside wrong?

// ---- BEKKHA (Bangla) ----
// Sothik niyom: age puro sum ber koro, tarpor length diye ek-bar bhag koro.
// Bhitore bhag korle age-r accumulator bar bar bhag hoye jay - answer bhul ashe.
// Chaile sesh step-e (index === array.length - 1) check kore bhag kora jay.
// Khali array-e length 0 -> 0/0 -> NaN, tai age length check koro.

// ---- CODE ----
const markList = [80, 90, 70, 60];

const totalMarks = markList.reduce(function (runningTotal, currentMark) {
  return runningTotal + currentMark;
}, 0);
const correctAverage = totalMarks / markList.length;

const wrongAverage = markList.reduce(function (runningTotal, currentMark) {
  return (runningTotal + currentMark) / 2;
}, 0);

const emptyMarks = [];
const safeAverage = emptyMarks.length === 0 ? 0 : emptyMarks.reduce(function (t, m) { return t + m; }, 0) / emptyMarks.length;

console.log("correctAverage ->", correctAverage);
console.log("bhitore bhag korle ->", wrongAverage);
console.log("khali array-e safeAverage ->", safeAverage);

// ---- OUTPUT ----
// correctAverage -> 75
// bhitore bhag korle -> 63.75
// khali array-e safeAverage -> 0

// ---- UTTOR (short answer) ----
// Age sum koro tarpor length diye bhag koro; bhitore bhag korle answer bhul hoy.
