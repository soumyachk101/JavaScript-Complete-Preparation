/* =============================================================
   07-Arrays / 01-array-basics / Q17
   ============================================================= */

// ---- QUESTION ----
// Assign one array to a second variable, push into the second variable, and show
// that both variables see the change because they share the same array.

// ---- EXPLANATION ----
// An array is an object, and object variables don't hold the value - they hold a memory reference.
// So assigning originalList to backupList doesn't create a new array,
// both variables point to the same array.
// Pushing on one is visible on the other, and the === comparison returns true.
// Trap: naming it "backup" doesn't actually make it a backup - a real copy needs slice()/spread.
// This bug happens most often when passing an array as a function argument.

// ---- CODE ----
const originalList = ["milk", "egg"];
const backupList = originalList;

backupList.push("bread");

console.log("originalList ->", originalList);
console.log("backupList ->", backupList);
console.log("same reference ->", originalList === backupList);
console.log("original length ->", originalList.length);

function addFreeGift(itemList) {
  itemList.push("free-gift");
}
addFreeGift(originalList);
console.log("after function call originalList ->", originalList);
console.log("after function call backupList ->", backupList);

// ---- OUTPUT ----
// originalList -> [ 'milk', 'egg', 'bread' ]
// backupList -> [ 'milk', 'egg', 'bread' ]
// same reference -> true
// original length -> 3
// after function call originalList -> [ 'milk', 'egg', 'bread', 'free-gift' ]
// after function call backupList -> [ 'milk', 'egg', 'bread', 'free-gift' ]

// ---- ANSWER ----
// Assigning an array copies the reference, not the data.
// So changing it in one place shows up everywhere.
