/* =============================================================
   07-Arrays / 02-add-and-remove / Q17
   ============================================================= */

// ---- QUESTION ----
// Empty an array in two ways - by setting length = 0 and by reassigning to a new []
// - and show how the two behave differently when another variable points to the array.

// ---- EXPLANATION ----
// An array is a reference type, so two variables can point to the same array.
// list.length = 0 empties that SAME array, so everyone pointing to it sees it as empty.
// list = [] creates a completely NEW array and only points that one variable to the new one.
// The old variable still holds the old, full array - this is the source of a silent bug.
// To clear shared data you need length = 0 (or splice(0)), not reassignment.

// ---- CODE ----
const sharedBasket = ["pen", "book", "bag"];
const anotherRefToBasket = sharedBasket;

sharedBasket.length = 0;
console.log("length = 0 -> sharedBasket ->", sharedBasket);
console.log("length = 0 -> anotherRefToBasket ->", anotherRefToBasket);
console.log("Both point to same array? ->", sharedBasket === anotherRefToBasket);

let sharedTrolley = ["milk", "eggs", "tea"];
const oldRefToTrolley = sharedTrolley;

sharedTrolley = [];
console.log("Reassign -> sharedTrolley ->", sharedTrolley);
console.log("Reassign -> oldRefToTrolley ->", oldRefToTrolley);
console.log("Still same array? ->", sharedTrolley === oldRefToTrolley);

function tryToEmptyByReassign(incomingList) {
  incomingList = [];
  return incomingList;
}
const callerList = ["a-item", "b-item"];
const insideResult = tryToEmptyByReassign(callerList);
console.log("Inside function returned ->", insideResult);
console.log("Caller list untouched ->", callerList);

// ---- OUTPUT ----
// length = 0 -> sharedBasket -> []
// length = 0 -> anotherRefToBasket -> []
// Both point to same array? -> true
// Reassign -> sharedTrolley -> []
// Reassign -> oldRefToTrolley -> [ 'milk', 'eggs', 'tea' ]
// Still same array? -> false
// Inside function returned -> []
// Caller list untouched -> [ 'a-item', 'b-item' ]

// ---- ANSWER ----
// length = 0 empties the actual array, so every reference sees it as empty.
// = [] only points that one variable to a new array; the old reference still holds the full array.
