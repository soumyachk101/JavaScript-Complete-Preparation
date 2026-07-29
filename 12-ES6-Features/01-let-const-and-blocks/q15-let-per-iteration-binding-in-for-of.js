/* =============================================================
   12-ES6-Features / 01-let-const-and-blocks / Q15
   ============================================================= */

// ---- QUESTION ----
// How does the per-iteration binding of let and const behave in a for-of loop?

// ---- EXPLANATION ----
// for-of with let or const allocates a brand new binding before each iteration
// and puts that element into it.
// Anything that closes over the loop variable therefore captures exactly the
// element it saw, and later iterations cannot disturb it.
// A var loop variable is one binding for the whole function, so every closure
// ends up reading the last element.
// Reassigning a let loop variable inside the body only affects that iteration,
// because the next iteration starts from a fresh binding.
// The trap is mixing var into a for-of loop that builds handlers, which quietly
// makes every handler identical.

// ---- CODE ----
const products = ["pen", "book", "lamp"];

const varReaders = [];
for (var legacyProduct of products) {
  varReaders.push(function () {
    return legacyProduct;
  });
}
console.log("var in for-of:  ", varReaders.map(function (fn) { return fn(); }));

const constReaders = [];
for (const product of products) {
  constReaders.push(function () {
    return product;
  });
}
console.log("const in for-of:", constReaders.map(function (fn) { return fn(); }));

for (let product of products) {
  product = product.toUpperCase();
  console.log("reassigned copy for this iteration only:", product);
}
console.log("the source array is untouched:", products);

// ---- OUTPUT ----
// var in for-of:   [ 'lamp', 'lamp', 'lamp' ]
// const in for-of: [ 'pen', 'book', 'lamp' ]
// reassigned copy for this iteration only: PEN
// reassigned copy for this iteration only: BOOK
// reassigned copy for this iteration only: LAMP
// the source array is untouched: [ 'pen', 'book', 'lamp' ]

// ---- ANSWER ----
// for-of gives let and const a fresh binding every iteration, so closures keep
// their own element and in-body reassignment cannot leak to the next round.
