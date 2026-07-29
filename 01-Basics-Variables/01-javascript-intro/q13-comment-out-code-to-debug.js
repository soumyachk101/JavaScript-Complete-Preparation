/* =============================================================
   01-Basics-Variables / 01-javascript-intro / Q13
   ============================================================= */

// ---- QUESTION ----
// How can commenting out one line help you find which line is causing a wrong
// result?

// ---- EXPLANATION ----
// The oldest debugging trick: comment out the suspicious line, then check
// if the output changes. If it changes, that line is the culprit.
// Here there are two calculations -- one correct, one wrong (tax applied
// twice). This way, turning lines off one by one helps find the real bug.

// ---- CODE ----
const itemPrice = 200;
const taxRate = 0.18;

let wrongTotal = itemPrice + itemPrice * taxRate;
wrongTotal = wrongTotal + itemPrice * taxRate; // suspicious line: tax added twice

let correctTotal = itemPrice + itemPrice * taxRate;
// correctTotal = correctTotal + itemPrice * taxRate;  <- kept commented out

console.log("Wrong total (tax applied twice):", wrongTotal);
console.log("Correct total (tax applied once):", correctTotal);
console.log("Difference caused by that one line:", wrongTotal - correctTotal);

// ---- OUTPUT ----
// Wrong total (tax applied twice): 272
// Correct total (tax applied once): 236
// Difference caused by that one line: 36

// ---- ANSWER ----
// Comment out the suspicious line and see if the output changes -- if it
// changes, that line has the bug.
