/* =============================================================
   06-Functions / 01-function-basics / Q13
   ============================================================= */

// ---- QUESTION ----
// What is a side effect and why does mutating an argument cause hidden bugs?

// ---- EXPLANATION ----
// A side effect means a function changes something outside itself besides its output -
// a global variable, an argument object/array, a file, or the console.
// Objects and arrays are passed by reference, so pushing into them inside also changes the caller's data.
// Bug: the caller thinks their array is unchanged, but it has actually been silently mutated.
// Fix: make a copy (spread) and return a new value.

// ---- CODE ----
let totalApiCallCount = 0;

function fetchUserImpure(userName) {
  totalApiCallCount = totalApiCallCount + 1;
  return "data of " + userName;
}

function addItemImpure(cartItems, newItem) {
  cartItems.push(newItem);
  return cartItems;
}

console.log(fetchUserImpure("Soumya"));
console.log(fetchUserImpure("Rahul"));
console.log("global counter changed ->", totalApiCallCount);

const originalCart = ["pen", "book"];
const returnedCart = addItemImpure(originalCart, "bag");

console.log("original cart ->", originalCart);
console.log("returned cart ->", returnedCart);
console.log("both are the same object ->", originalCart === returnedCart);

// ---- OUTPUT ----
// data of Soumya
// data of Rahul
// global counter changed -> 2
// original cart -> [ 'pen', 'book', 'bag' ]
// returned cart -> [ 'pen', 'book', 'bag' ]
// both are the same object -> true

// ---- ANSWER ----
// Changing something outside is a side effect; mutating an argument corrupts the caller's data.
