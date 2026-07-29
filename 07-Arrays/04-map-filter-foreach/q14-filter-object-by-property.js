/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q14
   ============================================================= */

// ---- QUESTION ----
// How do you filter an array of user objects to keep only the active ones?

// ---- BEKKHA (Bangla) ----
// Object array-e filter() korle callback-e puro object ashe.
// Sekhan theke property dekhe true/false return korte hoy.
// Boolean property hole seta soja return korlei hoy, === true lekha lagbe na.
// Trap: property missing thakle undefined -> falsy -> chup-chap bad jabe.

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

// ---- UTTOR (short answer) ----
// Object array-e filter() property dekhe select kore; missing property falsy hoy.
