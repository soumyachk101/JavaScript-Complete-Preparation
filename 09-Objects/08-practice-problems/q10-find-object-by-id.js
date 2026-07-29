/* =============================================================
   09-Objects / 08-practice-problems / Q10
   ============================================================= */

// ---- QUESTION ----
// Write a function that finds an object in an array by its id and handles the not-found case.

// ---- EXPLANATION ----
// find() returns the first matching element, or undefined when nothing matches.
// The trap is reading a property straight off the result — userList.find(...)
// .fullName throws a TypeError when there is no match.
// Optional chaining or an explicit check makes the not-found path safe, and
// findIndex() returning -1 is the same idea for positions.

// ---- CODE ----
function findById(itemList, wantedId) {
  return itemList.find((currentItem) => currentItem.id === wantedId);
}

const userList = [
  { id: 1, fullName: "Soumya" },
  { id: 2, fullName: "Rahul" },
];

console.log("found user =", findById(userList, 2));
console.log("missing user =", findById(userList, 99));
console.log("safe name read =", findById(userList, 99)?.fullName);
console.log("index of id 2 =", userList.findIndex((currentUser) => currentUser.id === 2));

try {
  console.log(findById(userList, 99).fullName);
} catch (caughtError) {
  console.log("caught error =", caughtError.message);
}

// ---- OUTPUT ----
// found user = { id: 2, fullName: 'Rahul' }
// missing user = undefined
// safe name read = undefined
// index of id 2 = 1
// caught error = Cannot read properties of undefined (reading 'fullName')

// ---- ANSWER ----
// find() returns undefined when nothing matches, so guard with optional chaining before reading a property.
