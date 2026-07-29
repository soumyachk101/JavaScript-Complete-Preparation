/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q19
   ============================================================= */

// ---- QUESTION ----
// Can you stop a forEach() loop early using break or return?

// ---- EXPLANATION ----
// You can't write break - it throws a syntax error, because the callback is a separate function.
// Writing return only ends THAT ONE iteration, the loop keeps going.
// If you want to stop early -> use a for-of loop (break works there), or some()/every().
// Below you can see that even with return, the remaining elements still get visited.

// ---- CODE ----
const numberList = [1, 2, 3, 4, 5];
let visitCount = 0;

numberList.forEach(function (currentNumber) {
  visitCount = visitCount + 1;
  if (currentNumber === 3) {
    console.log("found 3, returning early from this iteration");
    return;
  }
  console.log("processing ->", currentNumber);
});
console.log("how many times the callback ran ->", visitCount);

for (const currentNumber of numberList) {
  if (currentNumber === 3) {
    console.log("broke out of for-of at ->", currentNumber);
    break;
  }
}

// ---- OUTPUT ----
// processing -> 1
// processing -> 2
// found 3, returning early from this iteration
// processing -> 4
// processing -> 5
// how many times the callback ran -> 5
// broke out of for-of at -> 3

// ---- ANSWER ----
// forEach() cannot be stopped; return only skips one iteration, use for-of for break.
