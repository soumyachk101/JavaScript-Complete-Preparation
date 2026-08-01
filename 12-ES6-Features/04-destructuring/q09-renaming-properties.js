/* =============================================================
   12-ES6-Features / 04-destructuring / Q09
   ============================================================= */

// ---- QUESTION ----
// How do you give a destructured property a different variable name?

// ---- EXPLANATION ----
// Write propertyName: newBindingName inside the pattern; the left side is the
// key to look up and the right side is the variable that gets created.
// Renaming exists so you can avoid name collisions, escape unhelpful API key
// names, and destructure the same key from two different objects.
// It also lets you destructure keys that are not valid identifiers by quoting
// the key and giving it a legal name.
// The trap is reading the colon as "assign" - it points the other way round from
// an object literal, where the value sits on the right.

// ---- CODE ----
const apiResponse = { usr_nm: "priya99", cnt: 3, "total-price": 250 };

// old way
const oldUserName = apiResponse.usr_nm;
console.log("old way:", oldUserName);

// new way - rename while destructuring
const { usr_nm: userName, cnt: itemCount } = apiResponse;
console.log("new way:", userName, itemCount);

// a key that is not a valid identifier needs quoting plus a rename
const { "total-price": totalPrice } = apiResponse;
console.log("total price:", totalPrice);

// renaming avoids a collision between two objects with the same key
const primaryUser = { name: "Priya" };
const backupUser = { name: "Ravi" };
const { name: primaryName } = primaryUser;
const { name: backupName } = backupUser;
console.log("both names:", primaryName, backupName);

// the original key name is not defined as a variable
console.log("is usr_nm a binding?", typeof usr_nm === "undefined" ? "no" : "yes");

// ---- OUTPUT ----
// old way: priya99
// new way: priya99 3
// total price: 250
// both names: Priya Ravi
// is usr_nm a binding? no

// ---- ANSWER ----
// Use { key: newName } - the key is on the left of the colon and the new
// variable on the right; the original key never becomes a binding.
