/* =============================================================
   07-Arrays / 01-array-basics / Q16
   ============================================================= */

// ---- QUESTION ----
// Use delete on an array index and show that it leaves a hole instead of removing
// the element, then compare it with splice().

// ---- BEKKHA (Bangla) ----
// delete operator object-er property mucher jonno banano, array-er jonno noy.
// delete cartItems[1] korle index 1 muche jay kintu length same thake -
// result ekta hole, mane fanka jayga, ar baki element shift hoy na.
// Thik upay holo splice(index, 1) - eta element sorai, baki gulo shift kore
// ar length komay - mane array densely packed thake.
// Trap: delete er por length dekhe mone hoy element ache, kintu nei.

// ---- CODE ----
const cartItems = ["pen", "book", "bag", "cap"];
console.log("start ->", cartItems, "| length ->", cartItems.length);

delete cartItems[1];
console.log("after delete index 1 ->", cartItems, "| length ->", cartItems.length);
console.log("has index 1 ->", 1 in cartItems);
console.log("cartItems[2] still ->", cartItems[2]);

const spliceItems = ["pen", "book", "bag", "cap"];
const removedItems = spliceItems.splice(1, 1);
console.log("removed by splice ->", removedItems);
console.log("after splice ->", spliceItems, "| length ->", spliceItems.length);
console.log("has index 1 after splice ->", 1 in spliceItems);

// ---- OUTPUT ----
// start -> [ 'pen', 'book', 'bag', 'cap' ] | length -> 4
// after delete index 1 -> [ 'pen', <1 empty item>, 'bag', 'cap' ] | length -> 4
// has index 1 -> false
// cartItems[2] still -> bag
// removed by splice -> [ 'book' ]
// after splice -> [ 'pen', 'bag', 'cap' ] | length -> 3
// has index 1 after splice -> true

// ---- UTTOR (short answer) ----
// delete array-e hole rekhe jay, length komay na.
// Element sorate splice(index, 1) use koro.
