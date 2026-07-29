/* =============================================================
   06-Functions / 02-parameters-arguments / Q07
   ============================================================= */

// ---- QUESTION ----
// Is a default parameter like [] or {} created once, or fresh on every call?

// ---- BEKKHA (Bangla) ----
// JavaScript e default parameter expression ta protibar call er somoy notun kore
// evaluate hoy -- tai cartItems = [] mane protyek call e ekdom fresh array.
// Python er moto "mutable default shared thake" bug ekhane hoy NA.
// Kintu jodi tumi nijei function er baire ekta array banao ar seta default hisebe
// dao, tokhon sob call sei ek array share korbe -- setai asol bug.
// Common bug: shared default array e push korte thaka, ar purono data joma hote thaka.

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

// ---- UTTOR (short answer) ----
// Default expression protibar call e notun kore chole, tai [] mane fresh array.
// Baire declare kora array default hisebe dile sob call seta share kore -- setai bug.
