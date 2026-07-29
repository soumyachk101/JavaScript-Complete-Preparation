/* =============================================================
   07-Arrays / 02-add-and-remove / Q17
   ============================================================= */

// ---- QUESTION ----
// Empty an array in two ways - by setting length = 0 and by reassigning to a new []
// - and show how the two behave differently when another variable points to the array.

// ---- BEKKHA (Bangla) ----
// Array ekta reference type, tai duita variable ek-i array ke point korte pare.
// list.length = 0 SEI array take-i khali kore, tai jara point korche sobai khali dekhe.
// list = [] ekdom NOTUN array banay ar sudhu oi variable ta notun ta te point kore.
// Purano variable ta ekhono age-r bhora array dhore rakhe - eta silent bug er karon.
// Shared data clear korte hole length = 0 (ba splice(0)) use korte hoy, reassign na.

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

// ---- UTTOR (short answer) ----
// length = 0 asol array take khali kore, tai sob reference khali dekhe.
// = [] sudhu oi variable-ke notun array dey, purano reference bhora-i theke jay.
