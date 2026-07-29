/* =============================================================
   06-Functions / 01-function-basics / Q12
   ============================================================= */

// ---- QUESTION ----
// What makes a function pure, and how can you test that it is pure?

// ---- BEKKHA (Bangla) ----
// Pure function-er duto niyom: eki input dile sob somoy eki output, ar
// baire-r kono jinis change kore na.
// Test kora sohoj - eki argument diye baar baar call koro, result eki thakle pure.
// Pure function test kora ar cache kora onek sohoj, tai eta preferred.
// Date.now() ba Math.random() bhitore dhukale function ar pure thake na.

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
console.log("original bodlay ni ->", originalCart.length === 2);

// ---- OUTPUT ----
// call 1 -> 20
// call 2 -> 20
// original cart -> [ 'pen', 'book' ]
// updated cart -> [ 'pen', 'book', 'bag' ]
// original bodlay ni -> true

// ---- UTTOR (short answer) ----
// Pure function = eki input-e eki output, ar baire kichu change kore na.
