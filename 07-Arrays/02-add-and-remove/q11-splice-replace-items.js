/* =============================================================
   07-Arrays / 02-add-and-remove / Q11
   ============================================================= */

// ---- QUESTION ----
// Replace one item in a menu with two different items using splice(),
// and print the removed item along with the final menu.

// ---- BEKKHA (Bangla) ----
// splice(start, deleteCount, ...newItems) - ek sathe delete ar insert dutoi kore.
// Joto ta delete korchen ar joto ta insert korchen segulo SAMAN howa lagbe na.
// 1 ta muche 2 ta dhokale array-er length ek bere jabe - eta puropuri thik.
// Return value sudhu MUCHE JAWA item gulo, notun dhokano item gulo na.
// Ekhane amra "burger" muchhe "pizza" ar "pasta" boshachhi.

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

// ---- UTTOR (short answer) ----
// splice(start, count, ...newItems) purano item muche notun item boshay ek sathe.
// Delete ar insert er sonkha alada hote pare, tai length komte ba barte pare.
