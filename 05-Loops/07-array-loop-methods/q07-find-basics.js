/* =============================================================
   05-Loops / 07-array-loop-methods / Q07
   ============================================================= */

// ---- QUESTION ----
// What is the difference between find and filter?

// ---- EXPLANATION ----
// filter returns ALL matches in an array. find returns only the FIRST
// match — the element itself, not an array. If nothing matches, find gives
// undefined, filter gives an empty array []. Trap: an empty array [] is
// truthy, so "if (filterResult)" is always true. find also stops scanning
// as soon as it finds the first match, making it faster.

// ---- CODE ----
const userList = [
  { userName: "rina", userAge: 22 },
  { userName: "arif", userAge: 31 },
  { userName: "sumi", userAge: 35 },
];

const firstAdultUser = userList.find((currentUser) => currentUser.userAge > 30);
const allAdultUserList = userList.filter((currentUser) => currentUser.userAge > 30);
const missingUser = userList.find((currentUser) => currentUser.userAge > 90);

console.log("find gives:", firstAdultUser);
console.log("filter gives:", allAdultUserList);
console.log("find when not found:", missingUser);
console.log("filter when not found:", userList.filter((currentUser) => currentUser.userAge > 90));

// ---- OUTPUT ----
// find gives: { userName: 'arif', userAge: 31 }
// filter gives: [
//   { userName: 'arif', userAge: 31 },
//   { userName: 'sumi', userAge: 35 }
// ]
// find when not found: undefined
// filter when not found: []

// ---- ANSWER ----
// find = first element or undefined; filter = an array of all matches.
