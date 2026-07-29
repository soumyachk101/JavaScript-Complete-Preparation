/* =============================================================
   06-Functions / 04-scope-and-closure / Q08
   ============================================================= */

// ---- QUESTION ----
// What is variable shadowing, and how does an inner declaration hide the outer variable of the same name?

// ---- EXPLANATION ----
// Shadowing means declaring a new variable with the same name in an inner scope, which hides the outer one.
// Writing that name inside gives you the inner one, the outer one stays untouched and comes back once the block ends.
// A function parameter also shadows - if the parameter name matches an outer variable, the parameter wins inside.
// Common bug: thinking that assigning inside will change the outer value, but
// because of shadowing, the outer one stays the same.
// This is very confusing during debugging, so it's better to use distinct, meaningful names.

// ---- CODE ----
let discountRate = 10;

function applyMemberDiscount() {
  let discountRate = 25;
  console.log("inside function, shadowed discountRate ->", discountRate);
  discountRate = 30;
  console.log("inside function after change ->", discountRate);
}

applyMemberDiscount();
console.log("outside function, original discountRate ->", discountRate);

function showPrice(discountRate) {
  console.log("parameter shadows outer, discountRate ->", discountRate);
}

showPrice(99);
console.log("outer still ->", discountRate);

{
  let discountRate = 50;
  console.log("inside block, discountRate ->", discountRate);
}
console.log("after block, discountRate ->", discountRate);

// ---- OUTPUT ----
// inside function, shadowed discountRate -> 25
// inside function after change -> 30
// outside function, original discountRate -> 10
// parameter shadows outer, discountRate -> 99
// outer still -> 10
// inside block, discountRate -> 50
// after block, discountRate -> 10

// ---- ANSWER ----
// Declaring the same name inside hides the outer variable (shadowing), and the inner change doesn't reach outside.
