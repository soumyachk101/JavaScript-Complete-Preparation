/* =============================================================
   07-Arrays / 03-search-and-check / Q11
   ============================================================= */

// ---- QUESTION ----
// Given an array of user objects, write reusable lookup helpers with find() that
// search by email and by a combination of role and active status.

// ---- BEKKHA (Bangla) ----
// find()-er predicate-e jekono complex condition lekha jay, sudhu equality noy.
// Predicate 3-ta argument pay: (element, index, wholeArray) - dorkar hole use kora jay.
// Ekta helper function banale sei lookup logic bar bar reuse kora jay.
// Trap: email compare korar age case normalize (toLowerCase) na korle match miss hobe.
// Aro trap: find() sudhu PROTHOM match dey - sob match chaile filter() lagbe.

// ---- CODE ----
const registeredUsers = [
  { id: 11, name: "Rahim", email: "Rahim@Mail.com", role: "admin", isActive: false },
  { id: 12, name: "Karim", email: "karim@mail.com", role: "editor", isActive: true },
  { id: 13, name: "Sumi", email: "sumi@mail.com", role: "editor", isActive: true },
];

function findUserByEmail(userList, searchEmail) {
  const normalizedSearch = searchEmail.toLowerCase();
  return userList.find((user) => user.email.toLowerCase() === normalizedSearch);
}

console.log("Step 1 - total users:", registeredUsers.length);

const foundUser = findUserByEmail(registeredUsers, "rahim@mail.com");
console.log("Step 2 - found user by email:", foundUser);

const missingUser = findUserByEmail(registeredUsers, "nobody@mail.com");
console.log("Step 3 - missing user lookup:", missingUser);

const naiveMatch = registeredUsers.find((user) => user.email === "rahim@mail.com");
console.log("Step 4 - without toLowerCase normalization:", naiveMatch);

const firstActiveEditor = registeredUsers.find(
  (user) => user.role === "editor" && user.isActive === true
);
console.log("Step 5 - first active editor:", firstActiveEditor.name);

const allActiveEditors = registeredUsers.filter(
  (user) => user.role === "editor" && user.isActive === true
);
console.log("Step 6 - all active editors:", allActiveEditors.map((user) => user.name));

const secondHalfMatch = registeredUsers.find(
  (user, position, wholeList) => position >= wholeList.length / 2 && user.isActive
);
console.log("Step 7 - first active user in the second half:", secondHalfMatch.name);

// ---- OUTPUT ----
// Step 1 - total users: 3
// Step 2 - found user by email: {
//   id: 11,
//   name: 'Rahim',
//   email: 'Rahim@Mail.com',
//   role: 'admin',
//   isActive: false
// }
// Step 3 - missing user lookup: undefined
// Step 4 - without toLowerCase normalization: undefined
// Step 5 - first active editor: Karim
// Step 6 - all active editors: [ 'Karim', 'Sumi' ]
// Step 7 - first active user in the second half: Sumi

// ---- UTTOR (short answer) ----
// find()-e jekono predicate deya jay, tai object array-te multi-condition lookup sohoj.
// Kintu find() sudhu prothom match dey - sob match chaile filter() use korte hobe.
