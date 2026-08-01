/* =============================================================
   12-ES6-Features / 05-spread-and-rest / Q15
   ============================================================= */

// ---- QUESTION ----
// How does [...someMap] give an array of [key, value] entry pairs?

// ---- EXPLANATION ----
// A Map iterates as [key, value] pairs by default - that is what its
// built-in iterator yields on each step. Spreading a Map collects those pairs
// into a real array of two-element arrays, which you can then map, filter, or
// destructure. This is the same idea as spreading a Set, just applied to a
// collection whose entries carry both a key and a value.

// ---- CODE ----
const userRoles = new Map([
  ["alice", "admin"],
  ["bob", "editor"],
  ["carol", "viewer"],
]);

const rolesEntries = [...userRoles];

console.log("rolesEntries:", rolesEntries);
console.log("Array.isArray(rolesEntries)?", Array.isArray(rolesEntries));

for (const [userName, roleName] of rolesEntries) {
  console.log(`${userName} -> ${roleName}`);
}

// ---- OUTPUT ----
// rolesEntries: [ [ 'alice', 'admin' ], [ 'bob', 'editor' ], [ 'carol', 'viewer' ] ]
// Array.isArray(rolesEntries)? true
// alice -> admin
// bob -> editor
// carol -> viewer

// ---- ANSWER ----
// [...someMap] collects the Map's default [key, value] iteration into a real
// array of two-element key/value pairs.
