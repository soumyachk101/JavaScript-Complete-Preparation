/* =============================================================
   07-Arrays / 03-search-and-check / Q11
   ============================================================= */

// ---- QUESTION ----
// Given an array of user objects, write reusable lookup helpers with find() that
// search by email and by a combination of role and active status.

// ---- EXPLANATION ----
// find()'s predicate can express any complex condition, not just equality.
// The predicate receives 3 arguments: (element, index, wholeArray) - use them if needed.
// Wrapping the lookup logic in a helper function makes it reusable.
// Trap: forgetting to normalize case (toLowerCase) before comparing emails will cause missed matches.
// Another trap: find() only returns the FIRST match - if you need all matches, use filter().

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

// ---- ANSWER ----
// find() accepts any predicate, making multi-condition lookups on object arrays easy.
// But find() only returns the first match - if you need all matches, use filter().
