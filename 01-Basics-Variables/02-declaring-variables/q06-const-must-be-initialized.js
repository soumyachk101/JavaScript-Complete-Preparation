/* =============================================================
   01-Basics-Variables / 02-declaring-variables / Q06
   ============================================================= */

// ---- QUESTION ----
// Why does `const taxRate;` fail immediately, while `let taxRate;` is fine?

// ---- EXPLANATION ----
// const means "this binding will never change". So if you don't give it a
// value at creation, you'd never be able to give it one later -- the
// variable would stay empty forever.
// That's why JavaScript throws a SyntaxError right when it PARSES this.
// A SyntaxError can't be caught by try/catch (the file doesn't even load),
// so here eval() is used to demonstrate it while keeping the file running.

// ---- CODE ----
try {
  eval("const taxRate;");
} catch (thrownError) {
  console.log("const without a value threw:", thrownError.name);
  console.log("message:", thrownError.message);
}

let discountRate;
console.log("let without a value is fine, discountRate =", discountRate);

const taxRate = 0.18;
console.log("const with a value works, taxRate =", taxRate);

// ---- OUTPUT ----
// const without a value threw: SyntaxError
// message: Missing initializer in const declaration
// let without a value is fine, discountRate = undefined
// const with a value works, taxRate = 0.18

// ---- ANSWER ----
// const can't be assigned later, so giving it a value at creation time is
// MANDATORY.
