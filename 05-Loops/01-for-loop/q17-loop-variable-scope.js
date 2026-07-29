/* =============================================================
   05-Loops / 01-for-loop / Q17
   ============================================================= */

// ---- QUESTION ----
// What is the scope of a loop counter declared with `let` vs `var`?

// ---- EXPLANATION ----
// When declared with let, the counter only survives inside the loop — going
// outside it causes a ReferenceError.
// When declared with var, it survives across the whole function (or global
// scope), and is still accessible after the loop ends.

// ---- CODE ----
for (let innerCounter = 0; innerCounter < 3; innerCounter++) {
  // innerCounter is visible here
}

try {
  console.log(innerCounter);
} catch (error) {
  console.log("With let:", error.constructor.name, "- not accessible outside");
}

for (var outerCounter = 0; outerCounter < 3; outerCounter++) {
  // ...
}
console.log("With var, accessible outside too:", outerCounter);

// ---- OUTPUT ----
// With let: ReferenceError - not accessible outside
// With var, accessible outside too: 3

// ---- ANSWER ----
// let = block scope (inside the loop). var = function scope (survives outside too).
