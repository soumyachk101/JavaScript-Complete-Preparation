/* =============================================================
   02-DataTypes / 04-objects-and-conversion / Q01
   ============================================================= */

// ---- QUESTION ----
// What does it mean that objects and arrays are reference types?

// ---- EXPLANATION ----
// The variable does not hold the object, it holds an ADDRESS pointing to it.
// Assigning that variable to another copies the address, not the data, so both
// names now reach the same object.
// This is why a function can change an object passed into it, but cannot change
// a number passed into it.

// ---- CODE ----
const originalUser = { name: "Soumya", city: "Kolkata" };
const secondName = originalUser;

secondName.city = "Delhi";
console.log("changed through the second name:", originalUser.city);
console.log("same object?", originalUser === secondName);

function renameUser(userObject) {
  userObject.name = "Changed inside the function";
}
renameUser(originalUser);
console.log("after the function call:", originalUser.name);

// ---- OUTPUT ----
// changed through the second name: Delhi
// same object? true
// after the function call: Changed inside the function

// ---- ANSWER ----
// The variable stores an address, so copying it shares one object and changes
// are visible everywhere.
