/* =============================================================
   07-Arrays / 02-add-and-remove / Q11
   ============================================================= */

// ---- QUESTION ----
// Replace one item in a menu with two different items using splice(),
// and print the removed item along with the final menu.

// ---- EXPLANATION ----
// splice(start, deleteCount, ...newItems) - does both delete and insert at the same time.
// The number of items you delete and the number you insert don't have to be equal.
// Removing 1 and inserting 2 will increase the array's length by one - that's perfectly fine.
// The return value is only the REMOVED items, not the newly inserted ones.
// Here we're removing "burger" and putting "pizza" and "pasta" in its place.

// ---- CODE ----
const menuList = ["salad", "burger", "coffee"];
console.log("Before replace menuList ->", menuList);

const removedDishes = menuList.splice(1, 1, "pizza", "pasta");

console.log("splice() returned (removed) ->", removedDishes);
console.log("After replace menuList ->", menuList);
console.log("Length changed from 3 to ->", menuList.length);

const sizeList = ["small", "medium", "large"];
sizeList.splice(0, 2, "extra-small");
console.log("Replaced 2 items with 1 ->", sizeList);

// ---- OUTPUT ----
// Before replace menuList -> [ 'salad', 'burger', 'coffee' ]
// splice() returned (removed) -> [ 'burger' ]
// After replace menuList -> [ 'salad', 'pizza', 'pasta', 'coffee' ]
// Length changed from 3 to -> 4
// Replaced 2 items with 1 -> [ 'extra-small', 'large' ]

// ---- ANSWER ----
// splice(start, count, ...newItems) removes old items and inserts new ones at the same time.
// The delete and insert counts can differ, so the length may shrink or grow.
