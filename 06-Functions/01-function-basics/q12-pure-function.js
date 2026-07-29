/* =============================================================
   06-Functions / 01-function-basics / Q12
   ============================================================= */

// ---- QUESTION ----
// What makes a function pure, and how can you test that it is pure?

// ---- EXPLANATION ----
// A pure function follows two rules: the same input always gives the same output, and
// it does not change anything outside itself.
// Testing is easy - call it repeatedly with the same argument, and if the result stays the same, it's pure.
// Pure functions are much easier to test and cache, which is why they're preferred.
// Using Date.now() or Math.random() inside a function makes it no longer pure.

// ---- CODE ----
function calculateAreaOfRectangle(lengthValue, widthValue) {
  return lengthValue * widthValue;
}

function addItemPure(cartItems, newItem) {
  return [...cartItems, newItem];
}

console.log("call 1 ->", calculateAreaOfRectangle(5, 4));
console.log("call 2 ->", calculateAreaOfRectangle(5, 4));

const originalCart = ["pen", "book"];
const updatedCart = addItemPure(originalCart, "bag");

console.log("original cart ->", originalCart);
console.log("updated cart ->", updatedCart);
console.log("original unchanged ->", originalCart.length === 2);

// ---- OUTPUT ----
// call 1 -> 20
// call 2 -> 20
// original cart -> [ 'pen', 'book' ]
// updated cart -> [ 'pen', 'book', 'bag' ]
// original unchanged -> true

// ---- ANSWER ----
// Pure function = same input gives same output, and it doesn't change anything outside.
