/* =============================================================
   07-Arrays / 05-reduce / Q14
   ============================================================= */

// ---- QUESTION ----
// How do you turn an array of user objects into a lookup object keyed by id?

// ---- EXPLANATION ----
// Searching an array each time is O(n), but with an object keyed lookup you get O(1).
// Using reduce(), we place each object under its id key.
// This "normalize" pattern is very common in Redux/React state.
// Trap: if there's a duplicate id, the later one silently overwrites the earlier one.

// ---- CODE ----
const userList = [
  { id: 101, name: "Riya" },
  { id: 102, name: "Arnab" },
  { id: 103, name: "Sneha" }
];

const userById = userList.reduce(function (lookupObject, currentUser) {
  lookupObject[currentUser.id] = currentUser;
  return lookupObject;
}, {});

console.log("userById ->", userById);
console.log("id 102 is ->", userById[102].name);
console.log("a non-existent id ->", userById[999]);

// ---- OUTPUT ----
// userById -> {
//   '101': { id: 101, name: 'Riya' },
//   '102': { id: 102, name: 'Arnab' },
//   '103': { id: 103, name: 'Sneha' }
// }
// id 102 is -> Arnab
// a non-existent id -> undefined

// ---- ANSWER ----
// Using reduce() to turn an array into an id-keyed object makes lookups O(1).
