/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q14
   ============================================================= */

// ---- QUESTION ----
// How do you filter an array of user objects to keep only the active ones?

// ---- EXPLANATION ----
// When you filter() an object array, the callback receives the whole object.
// From there, you check a property and return true/false.
// If it's a boolean property, you can just return it directly, no need to write === true.
// Trap: if the property is missing it's undefined -> falsy -> silently dropped.

// ---- CODE ----
const userList = [
  { name: "Riya", isActive: true, city: "Kolkata" },
  { name: "Arnab", isActive: false, city: "Delhi" },
  { name: "Sneha", isActive: true, city: "Pune" },
  { name: "Bikash", city: "Howrah" }
];

const activeUsers = userList.filter(function (currentUser) {
  return currentUser.isActive;
});
const activeUserNames = activeUsers.map(function (currentUser) {
  return currentUser.name;
});

console.log("active user count ->", activeUsers.length);
console.log("active user names ->", activeUserNames);

// ---- OUTPUT ----
// active user count -> 2
// active user names -> [ 'Riya', 'Sneha' ]

// ---- ANSWER ----
// filter() on an object array selects based on a property; a missing property is falsy.
