/* =============================================================
   05-Loops / 03-do-while-loop / Q14
   ============================================================= */

// ---- QUESTION ----
// When should you NOT use a do-while loop, and what should be used instead?

// ---- EXPLANATION ----
// Avoid do-while whenever the body must not run on empty input, because the
// body is guaranteed to run once before any check happens.
// Processing an empty array with do-while reads element zero of an empty list,
// which is undefined, and that quietly corrupts totals or throws later on.
// Use a while loop or a for loop instead: both test first, so an empty list
// simply produces zero iterations.
// Rule of thumb: do-while for "always at least once", while for "maybe never".

// ---- CODE ----
const emptyOrderList = [];

let wrongIndex = 0;
let wrongTotal = 0;
do {
  const currentOrder = emptyOrderList[wrongIndex];
  console.log("do-while read:", currentOrder);
  wrongTotal = wrongTotal + Number(currentOrder || 0);
  wrongIndex++;
} while (wrongIndex < emptyOrderList.length);
console.log("do-while ran", wrongIndex, "time(s) on an empty list");

let correctIndex = 0;
let correctTotal = 0;
while (correctIndex < emptyOrderList.length) {
  correctTotal = correctTotal + emptyOrderList[correctIndex];
  correctIndex++;
}
console.log("while ran", correctIndex, "time(s) on an empty list");
console.log("correct total:", correctTotal);

// ---- OUTPUT ----
// do-while read: undefined
// do-while ran 1 time(s) on an empty list
// while ran 0 time(s) on an empty list
// correct total: 0

// ---- ANSWER ----
// Do not use do-while when the input may be empty, since the body still runs
// once — use a while or for loop, which check the condition first.
