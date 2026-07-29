/* =============================================================
   12-ES6-Features / 02-arrow-functions / Q03
   ============================================================= */

// ---- QUESTION ----
// What is the difference between an arrow body without braces and one with
// braces?

// ---- EXPLANATION ----
// If the body is a single expression written without braces, that expression is
// returned automatically - this is the implicit (concise) return.
// The moment you add braces the body becomes a normal statement block, so you
// must write the word return yourself.
// The concise form exists so tiny callbacks fit on one line.
// The classic trap: adding braces "just to be tidy" and forgetting return, which
// silently turns the function into one that always returns undefined.

// ---- CODE ----
const priceWithTaxImplicit = (price) => price * 1.2;
const priceWithTaxExplicit = (price) => {
  return price * 1.2;
};
const priceWithTaxBroken = (price) => {
  price * 1.2;
};

console.log("implicit return:", priceWithTaxImplicit(100));
console.log("explicit return:", priceWithTaxExplicit(100));
console.log("braces, no return:", priceWithTaxBroken(100));
console.log("broken is undefined?", priceWithTaxBroken(100) === undefined);

// ---- OUTPUT ----
// implicit return: 120
// explicit return: 120
// braces, no return: undefined
// broken is undefined? true

// ---- ANSWER ----
// No braces means the single expression is returned automatically; with braces
// you must write return, otherwise the function returns undefined.
