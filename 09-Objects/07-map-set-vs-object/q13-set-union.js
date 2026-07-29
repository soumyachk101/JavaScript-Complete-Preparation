/* =============================================================
   09-Objects / 07-map-set-vs-object / Q13
   ============================================================= */

// ---- QUESTION ----
// How do you build the union of two Sets?

// ---- EXPLANATION ----
// The union is every value that appears in either Set, counted once.
// The classic way is to spread both Sets into one array and hand it to the Set
// constructor, which drops the duplicates for you.
// Modern engines also ship a built-in setA.union(setB) that returns a new Set
// and never modifies the originals.
// Common trap: assuming union mutates the first Set. It does not — you must
// keep the returned value, otherwise the work is thrown away.

// ---- CODE ----
const morningAttendees = new Set(["Ravi", "Meera", "Arjun"]);
const eveningAttendees = new Set(["Meera", "Sara"]);

const unionBySpread = new Set([...morningAttendees, ...eveningAttendees]);
console.log("union by spread =", unionBySpread);
console.log("union size =", unionBySpread.size);

if (typeof morningAttendees.union === "function") {
  const unionByMethod = morningAttendees.union(eveningAttendees);
  console.log("union by built-in method =", unionByMethod);
} else {
  console.log("built-in union not available in this Node version");
}

console.log("original morning set unchanged =", morningAttendees);
console.log("original evening set unchanged =", eveningAttendees);

// ---- OUTPUT ----
// union by spread = Set(4) { 'Ravi', 'Meera', 'Arjun', 'Sara' }
// union size = 4
// union by built-in method = Set(4) { 'Ravi', 'Meera', 'Arjun', 'Sara' }
// original morning set unchanged = Set(3) { 'Ravi', 'Meera', 'Arjun' }
// original evening set unchanged = Set(2) { 'Meera', 'Sara' }

// ---- ANSWER ----
// Use new Set([...setA, ...setB]) (or setA.union(setB) where supported); both return a new Set and leave the originals untouched.
