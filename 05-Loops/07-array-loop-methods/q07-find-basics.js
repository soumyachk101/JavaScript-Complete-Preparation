/* =============================================================
   05-Loops / 07-array-loop-methods / Q07
   ============================================================= */

// ---- QUESTION ----
// What is the difference between find and filter?

// ---- BEKKHA (Bangla) ----
// filter SOB match return kore ekta array-te. find PROTHOM match-tai
// return kore — element nijei, array na. Kichu na pele find dey undefined,
// filter dey khali array []. Trap: khali array [] truthy, tai
// "if (filterResult)" always true hoy. find prothom match paoyar por
// baki element gulo scan-i kore na, tai eta faster.

// ---- CODE ----
const userList = [
  { userName: "rina", userAge: 22 },
  { userName: "arif", userAge: 31 },
  { userName: "sumi", userAge: 35 },
];

const firstAdultUser = userList.find((currentUser) => currentUser.userAge > 30);
const allAdultUserList = userList.filter((currentUser) => currentUser.userAge > 30);
const missingUser = userList.find((currentUser) => currentUser.userAge > 90);

console.log("find dilo:", firstAdultUser);
console.log("filter dilo:", allAdultUserList);
console.log("Na pele find:", missingUser);
console.log("Na pele filter:", userList.filter((currentUser) => currentUser.userAge > 90));

// ---- OUTPUT ----
// find dilo: { userName: 'arif', userAge: 31 }
// filter dilo: [
//   { userName: 'arif', userAge: 31 },
//   { userName: 'sumi', userAge: 35 }
// ]
// Na pele find: undefined
// Na pele filter: []

// ---- UTTOR (short answer) ----
// find = prothom element ba undefined; filter = sob match-er array.
