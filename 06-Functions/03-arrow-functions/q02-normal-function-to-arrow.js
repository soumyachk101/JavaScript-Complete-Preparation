/* =============================================================
   06-Functions / 03-arrow-functions / Q02
   ============================================================= */

// ---- QUESTION ----
// How do you convert a normal function declaration into an equivalent arrow function?

// ---- EXPLANATION ----
// The conversion rule: turn `function name(params) { return X; }` into
// `const name = (params) => X;`.
// Steps: remove the `function` keyword, put the name in a const, put `=>`
// after the params, and if there's only a return, remove both the braces and the return.
// Common bug: an arrow function lives in a `const`, so it's not hoisted --
// calling it before it's declared throws a ReferenceError.

// ---- CODE ----
function calculateAreaNormal(rectWidth, rectHeight) {
  return rectWidth * rectHeight;
}

const calculateAreaArrow = (rectWidth, rectHeight) => rectWidth * rectHeight;

console.log("normal version:", calculateAreaNormal(5, 4));
console.log("arrow version:", calculateAreaArrow(5, 4));
console.log("same result:", calculateAreaNormal(5, 4) === calculateAreaArrow(5, 4));

try {
  console.log(notDeclaredYet(2));
} catch (err) {
  console.log("hoisting problem:", err.message);
}
const notDeclaredYet = (someNumber) => someNumber * 2;
console.log("after declaration:", notDeclaredYet(2));

// ---- OUTPUT ----
// normal version: 20
// arrow version: 20
// same result: true
// hoisting problem: Cannot access 'notDeclaredYet' before initialization
// after declaration: 4

// ---- ANSWER ----
// Remove `function`, add `=>`, drop the braces if there's a single-line return.
// Remember: an arrow function isn't hoisted, it must be declared first.
