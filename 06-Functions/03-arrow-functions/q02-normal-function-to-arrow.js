/* =============================================================
   06-Functions / 03-arrow-functions / Q02
   ============================================================= */

// ---- QUESTION ----
// How do you convert a normal function declaration into an equivalent arrow function?

// ---- BEKKHA (Bangla) ----
// Convert korar niyom: `function name(params) { return X; }` ke
// `const name = (params) => X;` banao.
// Step: `function` keyword muche dao, name ke const e rakho, params er por `=>` boshao,
// ar shudhu ekta return thakle braces + return duitai muche dao.
// Common bug: arrow function `const` e thake, tai hoisting hoy na --
// declare korar age call korle ReferenceError khabe.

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

// ---- UTTOR (short answer) ----
// `function` sorao, `=>` boshao, ek line return hole braces baad dao.
// Mone rakho arrow function hoist hoy na, age declare korte hobe.
