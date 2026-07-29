/* =============================================================
   09-Objects / 08-practice-problems / Q03
   ============================================================= */

// ---- QUESTION ----
// What happens when you invert an object whose values are not unique, and how do you keep every key?

// ---- EXPLANATION ----
// A plain invert loses data: two keys sharing the same value collapse into one
// entry and the last one processed wins.
// The fix is to collect the keys into an array per value instead of overwriting.
// This is the same idea as grouping, so the result is a value -> keys map.

// ---- CODE ----
const roleByPerson = { soumya: "admin", rahul: "editor", priya: "admin" };

function invertLosingData(sourceObject) {
  return Object.fromEntries(
    Object.entries(sourceObject).map(([personName, roleName]) => [roleName, personName])
  );
}

function invertKeepingAll(sourceObject) {
  const grouped = {};
  for (const [personName, roleName] of Object.entries(sourceObject)) {
    if (!grouped[roleName]) grouped[roleName] = [];
    grouped[roleName].push(personName);
  }
  return grouped;
}

console.log("original =", roleByPerson);
console.log("naive invert (soumya is lost) =", invertLosingData(roleByPerson));
console.log("safe invert =", invertKeepingAll(roleByPerson));

// ---- OUTPUT ----
// original = { soumya: 'admin', rahul: 'editor', priya: 'admin' }
// naive invert (soumya is lost) = { admin: 'priya', editor: 'rahul' }
// safe invert = { admin: [ 'soumya', 'priya' ], editor: [ 'rahul' ] }

// ---- ANSWER ----
// Duplicate values overwrite each other during a plain invert; push into an array per value to keep every key.
