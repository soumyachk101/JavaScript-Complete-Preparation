/* =============================================================
   09-Objects / 08-practice-problems / Q16
   ============================================================= */

// ---- QUESTION ----
// Write a pick helper that returns a new object containing only the requested keys.

// ---- EXPLANATION ----
// pick copies a whitelist of keys, which is how you strip a password or an
// internal field before sending an object to the client.
// The trap is blindly copying every requested key — a key that does not exist
// would be added with the value undefined, so check with Object.hasOwn first.
// The original object is never modified; pick always returns a fresh object.

// ---- CODE ----
function pick(sourceObject, keyList) {
  const pickedResult = {};
  for (const currentKey of keyList) {
    if (Object.hasOwn(sourceObject, currentKey)) pickedResult[currentKey] = sourceObject[currentKey];
  }
  return pickedResult;
}

const userRecord = {
  id: 7,
  fullName: "Soumya",
  email: "soumya@example.com",
  passwordHash: "secret-hash",
};

const publicUser = pick(userRecord, ["id", "fullName"]);

console.log("public user =", publicUser);
console.log("password included? =", Object.hasOwn(publicUser, "passwordHash"));
console.log("missing key is skipped =", pick(userRecord, ["id", "phoneNumber"]));
console.log("original untouched =", Object.keys(userRecord));

// ---- OUTPUT ----
// public user = { id: 7, fullName: 'Soumya' }
// password included? = false
// missing key is skipped = { id: 7 }
// original untouched = [ 'id', 'fullName', 'email', 'passwordHash' ]

// ---- ANSWER ----
// Loop the wanted keys, copy only those the source actually owns, and return the new object.
