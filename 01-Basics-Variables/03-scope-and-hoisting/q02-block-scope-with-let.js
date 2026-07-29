/* =============================================================
   01-Basics-Variables / 03-scope-and-hoisting / Q02
   ============================================================= */

// ---- QUESTION ----
// What does block scope mean for let and const?

// ---- EXPLANATION ----
// Any pair of braces creates a block: an if body, a loop body, or even a bare
// { }. A let or const declared inside that block cannot be seen outside it.
// This is what keeps loop counters and temporary values from leaking into the
// rest of your function.

// ---- CODE ----
{
  const insideBlock = "born and dies inside the braces";
  console.log("inside the block:", insideBlock);
}

try {
  console.log(insideBlock);
} catch (error) {
  console.log("outside the block:", error.constructor.name);
}

if (true) {
  let temporaryValue = 42;
  console.log("inside if:", temporaryValue);
}

// ---- OUTPUT ----
// inside the block: born and dies inside the braces
// outside the block: ReferenceError
// inside if: 42

// ---- ANSWER ----
// let and const live only inside the braces where they are declared.
