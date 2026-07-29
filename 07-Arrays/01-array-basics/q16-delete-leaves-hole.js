/* =============================================================
   07-Arrays / 01-array-basics / Q16
   ============================================================= */

// ---- QUESTION ----
// Use delete on an array index and show that it leaves a hole instead of removing
// the element, then compare it with splice().

// ---- EXPLANATION ----
// The delete operator was designed to remove object properties, not for arrays.
// Doing delete cartItems[1] removes index 1 but the length stays the same -
// the result is a hole, an empty slot, and the remaining elements don't shift.
// The correct way is splice(index, 1) - this removes the element, shifts the rest,
// and reduces the length - keeping the array densely packed.
// Trap: after delete, the length makes it look like the element is still there, but it isn't.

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

// ---- ANSWER ----
// delete leaves a hole in the array, it does not reduce the length.
// To actually remove an element, use splice(index, 1).
