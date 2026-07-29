/* =============================================================
   06-Functions / 02-parameters-arguments / Q07
   ============================================================= */

// ---- QUESTION ----
// Is a default parameter like [] or {} created once, or fresh on every call?

// ---- EXPLANATION ----
// In JavaScript, a default parameter expression like [] or {} is evaluated
// freshly on every call -- so cartItems = [] means a completely fresh array each time.
// The "mutable default shared across calls" bug from Python does NOT happen here.
// But if you create an array yourself outside the function and give it as the
// default, then all calls will share that same array -- that's the real bug.
// Common bug: pushing into a shared default array, causing old data to accumulate.

// ---- CODE ----
// SAFE -> fresh array on every call
function addItemSafe(itemName, cartItems = []) {
  cartItems.push(itemName);
  return cartItems;
}

console.log("Safe call 1:", addItemSafe("Book"));
console.log("Safe call 2:", addItemSafe("Pen"));
console.log("Safe call 3:", addItemSafe("Bag"));

// BUGGY -> one shared array declared outside is reused by every call
const sharedCart = [];
function addItemShared(itemName, cartItems = sharedCart) {
  cartItems.push(itemName);
  return cartItems;
}

console.log("Shared call 1:", addItemShared("Book"));
console.log("Shared call 2:", addItemShared("Pen"));
console.log("Shared call 3:", addItemShared("Bag"));

// Proof that the default expression really runs on each call
let defaultRunCount = 0;
function trackDefault(orderId = ++defaultRunCount) {
  console.log("orderId:", orderId, "| default expression ran", defaultRunCount, "time(s)");
}
trackDefault();
trackDefault();
trackDefault(500); // argument given -> default expression does NOT run
console.log("Final defaultRunCount:", defaultRunCount);

// ---- OUTPUT ----
// Safe call 1: [ 'Book' ]
// Safe call 2: [ 'Pen' ]
// Safe call 3: [ 'Bag' ]
// Shared call 1: [ 'Book' ]
// Shared call 2: [ 'Book', 'Pen' ]
// Shared call 3: [ 'Book', 'Pen', 'Bag' ]
// orderId: 1 | default expression ran 1 time(s)
// orderId: 2 | default expression ran 2 time(s)
// orderId: 500 | default expression ran 2 time(s)
// Final defaultRunCount: 2

// ---- ANSWER ----
// The default expression runs fresh on every call, so [] means a fresh array each time.
// If an array declared outside is used as the default, all calls share it -- that's the bug.
