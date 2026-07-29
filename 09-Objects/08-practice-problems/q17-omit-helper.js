/* =============================================================
   09-Objects / 08-practice-problems / Q17
   ============================================================= */

// ---- QUESTION ----
// Write an omit helper that returns a new object without the listed keys.

// ---- EXPLANATION ----
// omit is the opposite of pick: copy everything except a blacklist of keys.
// Filtering Object.entries and rebuilding with Object.fromEntries does it in
// one expression.
// The trap is using delete on the original object — that mutates shared data;
// build a new object instead so callers keep their copy intact.

// ---- CODE ----
function omit(sourceObject, keysToRemove) {
  return Object.fromEntries(
    Object.entries(sourceObject).filter(([currentKey]) => !keysToRemove.includes(currentKey))
  );
}

const userRecord = {
  id: 7,
  fullName: "Soumya",
  email: "soumya@example.com",
  passwordHash: "secret-hash",
};

const safeUser = omit(userRecord, ["passwordHash", "email"]);

console.log("safe user =", safeUser);
console.log("remaining keys =", Object.keys(safeUser));
console.log("original still has password =", Object.hasOwn(userRecord, "passwordHash"));
console.log("omitting nothing =", omit(userRecord, []));

// ---- OUTPUT ----
// safe user = { id: 7, fullName: 'Soumya' }
// remaining keys = [ 'id', 'fullName' ]
// original still has password = true
// omitting nothing = {
//   id: 7,
//   fullName: 'Soumya',
//   email: 'soumya@example.com',
//   passwordHash: 'secret-hash'
// }

// ---- ANSWER ----
// Filter the entries against the blacklist and rebuild with Object.fromEntries, leaving the original intact.
