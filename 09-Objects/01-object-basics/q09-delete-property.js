/* =============================================================
   09-Objects / 01-object-basics / Q09
   ============================================================= */

// ---- QUESTION ----
// How do you remove a property from an object, and what does `delete` return?

// ---- EXPLANATION ----
// Writing delete obj.key removes the property entirely, it doesn't just become undefined.
// The difference is significant: setting it to undefined would still show
// the key in an "in" check, but delete removes the key from the list entirely.
// delete returns a boolean — even deleting a non-existent key gives true.

// ---- CODE ----
const userAccount = {
  username: "soumya",
  password: "secret123",
  email: "soumya@example.com",
};

const deleteResult = delete userAccount.password;
console.log("delete returned =", deleteResult);
console.log("after delete =", userAccount);
console.log("'password' in userAccount ->", "password" in userAccount);
console.log("deleting a non-existent key ->", delete userAccount.nothingHere);

// ---- OUTPUT ----
// delete returned = true
// after delete = { username: 'soumya', email: 'soumya@example.com' }
// 'password' in userAccount -> false
// deleting a non-existent key -> true

// ---- ANSWER ----
// delete obj.key removes the property entirely and almost always returns true.
