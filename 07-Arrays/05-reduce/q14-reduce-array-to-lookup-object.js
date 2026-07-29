/* =============================================================
   07-Arrays / 05-reduce / Q14
   ============================================================= */

// ---- QUESTION ----
// How do you turn an array of user objects into a lookup object keyed by id?

// ---- BEKKHA (Bangla) ----
// Array-te khujte gele protibar O(n) search, kintu object-e key diye O(1)-e pawa jay.
// reduce() diye protita object-ke tar id key-r niche bosiye di.
// Ei "normalise" pattern Redux/React state-e khub common.
// Trap: duplicate id thakle pore-r ta age-r ta-ke chup-chap overwrite kore dey.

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
console.log("102 ke ->", userById[102].name);
console.log("nei erokom id ->", userById[999]);

// ---- OUTPUT ----
// userById -> {
//   '101': { id: 101, name: 'Riya' },
//   '102': { id: 102, name: 'Arnab' },
//   '103': { id: 103, name: 'Sneha' }
// }
// 102 ke -> Arnab
// nei erokom id -> undefined

// ---- UTTOR (short answer) ----
// reduce() diye array-ke id-keyed object banale lookup O(1) hoye jay.
