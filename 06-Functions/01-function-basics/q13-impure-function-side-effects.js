/* =============================================================
   06-Functions / 01-function-basics / Q13
   ============================================================= */

// ---- QUESTION ----
// What is a side effect and why does mutating an argument cause hidden bugs?

// ---- BEKKHA (Bangla) ----
// Side effect mane function nijer output chhara baire-r kichu bodle dey -
// global variable, argument object/array, file, ba console.
// Object ar array reference-e jay, tai bhitore push korle caller-er data-o bodlay.
// Bug: caller bhabe tar array age-r motoi ache, kintu asole silent bhabe bodle geche.
// Fix: copy banao (spread) ar notun value return koro.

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
console.log("global counter bodle gelo ->", totalApiCallCount);

const originalCart = ["pen", "book"];
const returnedCart = addItemImpure(originalCart, "bag");

console.log("original cart ->", originalCart);
console.log("returned cart ->", returnedCart);
console.log("duto eki object ->", originalCart === returnedCart);

// ---- OUTPUT ----
// data of Soumya
// data of Rahul
// global counter bodle gelo -> 2
// original cart -> [ 'pen', 'book', 'bag' ]
// returned cart -> [ 'pen', 'book', 'bag' ]
// duto eki object -> true

// ---- UTTOR (short answer) ----
// Baire-r data bodlano-i side effect; argument mutate korle caller-er data noshto hoy.
