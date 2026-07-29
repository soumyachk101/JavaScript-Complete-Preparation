/* =============================================================
   05-Loops / 04-break-continue / Q08
   ============================================================= */

// ---- QUESTION ----
// Can you use `break` inside `forEach`? If not, what should you use?

// ---- EXPLANATION ----
// Using break inside forEach causes a SyntaxError — because the body is a
// callback function, not a loop. forEach will always iterate the whole array.
// Alternatives:
//   - for...of  -> break works
//   - some()    -> stops when it returns true
//   - find()    -> stops when it finds the first match

// ---- CODE ----
const numberList = [1, 2, 3, 4, 5];
let visitedCount = 0;

// forEach — cannot be stopped
numberList.forEach(function (currentNumber) {
  visitedCount++;
  if (currentNumber === 3) return;    // only exits this callback
});
console.log("elements forEach visited:", visitedCount);

// for...of — can be stopped
visitedCount = 0;
for (const currentNumber of numberList) {
  visitedCount++;
  if (currentNumber === 3) break;
}
console.log("elements for...of visited:", visitedCount);

// ---- OUTPUT ----
// elements forEach visited: 5
// elements for...of visited: 3

// ---- ANSWER ----
// break doesn't work in forEach. Use for...of, some(), or find() instead.
