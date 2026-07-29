/* =============================================================
   07-Arrays / 06-sort-and-reverse / Q23
   ============================================================= */

// ---- QUESTION ----
// How do you compute the union, intersection and difference of two arrays using
// a Set, and why is the Set version faster than nested includes()?

// ---- EXPLANATION ----
// Union: put both arrays into one Set and spread it back - duplicates disappear.
// Intersection: keep the items of the first array that the second array's Set has.
// Difference: keep the items of the first array that the second array's Set does not
// have. Difference is one-directional, so A minus B is not B minus A.
// Set.has() is roughly constant time, while array.includes() rescans the whole array,
// so the nested-includes version is O(n * m) and the Set version is O(n + m).
// Trap: dedupe the input first if the source array itself has repeats - filter alone
// will happily emit the same value twice.

// ---- CODE ----
const morningStaff = ["Ali", "Bina", "Chandra", "Deep", "Bina"];
const eveningStaff = ["Chandra", "Esha", "Ali", "Farid"];

const eveningSet = new Set(eveningStaff);
const morningSet = new Set(morningStaff);

const union = [...new Set([...morningStaff, ...eveningStaff])];
console.log("Step 1 - morning staff ->", morningStaff);
console.log("Step 2 - evening staff ->", eveningStaff);
console.log("Step 3 - union, anyone who worked ->", union);

const intersection = [...morningSet].filter(function (personName) {
  return eveningSet.has(personName);
});
console.log("Step 4 - intersection, worked both shifts ->", intersection);

const morningOnly = [...morningSet].filter(function (personName) {
  return !eveningSet.has(personName);
});
console.log("Step 5 - morning only ->", morningOnly);

const eveningOnly = [...eveningSet].filter(function (personName) {
  return !morningSet.has(personName);
});
console.log("Step 6 - evening only, difference is one-directional ->", eveningOnly);

const symmetricDifference = [...morningOnly, ...eveningOnly];
console.log("Step 7 - exactly one shift ->", symmetricDifference);

const withoutDedupe = morningStaff.filter(function (personName) {
  return !eveningSet.has(personName);
});
console.log("Step 8 - forgetting to dedupe first repeats Bina ->", withoutDedupe);

console.log("Step 9 - union sorted for display ->", union.toSorted().join(", "));

// ---- OUTPUT ----
// Step 1 - morning staff -> [ 'Ali', 'Bina', 'Chandra', 'Deep', 'Bina' ]
// Step 2 - evening staff -> [ 'Chandra', 'Esha', 'Ali', 'Farid' ]
// Step 3 - union, anyone who worked -> [ 'Ali', 'Bina', 'Chandra', 'Deep', 'Esha', 'Farid' ]
// Step 4 - intersection, worked both shifts -> [ 'Ali', 'Chandra' ]
// Step 5 - morning only -> [ 'Bina', 'Deep' ]
// Step 6 - evening only, difference is one-directional -> [ 'Esha', 'Farid' ]
// Step 7 - exactly one shift -> [ 'Bina', 'Deep', 'Esha', 'Farid' ]
// Step 8 - forgetting to dedupe first repeats Bina -> [ 'Bina', 'Deep', 'Bina' ]
// Step 9 - union sorted for display -> Ali, Bina, Chandra, Deep, Esha, Farid

// ---- ANSWER ----
// Union is [...new Set([...a, ...b])], intersection is a.filter(item => setB.has(item)),
// difference is the same filter negated. Set.has() keeps it O(n + m) instead of O(n * m).
