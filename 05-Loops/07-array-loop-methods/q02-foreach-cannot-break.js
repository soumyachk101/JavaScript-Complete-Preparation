/* =============================================================
   05-Loops / 07-array-loop-methods / Q02
   ============================================================= */

// ---- QUESTION ----
// Can you stop a forEach loop early with break or return?

// ---- EXPLANATION ----
// No. Writing break inside forEach causes a SyntaxError, because break only
// works inside a real loop. Writing return only ends THAT callback, the
// whole loop keeps going — meaning it behaves like "continue".
// If you need an early exit, use for...of + break, or some() / find().

// ---- CODE ----
const numberList = [1, 2, 3, 4, 5];

// return = skips just once, doesn't stop the loop
numberList.forEach((currentNumber) => {
  if (currentNumber === 3) return;
  console.log("forEach sees:", currentNumber);
});

// To actually stop, use for...of
for (const currentNumber of numberList) {
  if (currentNumber === 3) break;
  console.log("for...of sees:", currentNumber);
}

// ---- OUTPUT ----
// forEach sees: 1
// forEach sees: 2
// forEach sees: 4
// forEach sees: 5
// for...of sees: 1
// for...of sees: 2

// ---- ANSWER ----
// forEach can't be stopped; return = continue. Use for...of if you need break.
