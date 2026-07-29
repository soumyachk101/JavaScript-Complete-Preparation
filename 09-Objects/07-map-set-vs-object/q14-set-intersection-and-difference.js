/* =============================================================
   09-Objects / 07-map-set-vs-object / Q14
   ============================================================= */

// ---- QUESTION ----
// How do you compute the intersection and the difference of two Sets?

// ---- EXPLANATION ----
// Intersection keeps only values present in BOTH sets; difference keeps values
// in the first set that are missing from the second.
// The portable recipe is to spread one set into an array, filter it with the
// other set's .has(), and wrap the result back into a new Set.
// Difference is directional: A minus B is not the same as B minus A, while
// intersection gives the same result either way.
// Common trap: using array.includes() for the filter on large data — that turns
// a fast hash check into a full scan for every element.

// ---- CODE ----
const frontendSkills = new Set(["html", "css", "javascript", "react"]);
const backendSkills = new Set(["javascript", "node", "sql"]);

const sharedSkills = new Set(
  [...frontendSkills].filter(function (skillName) {
    return backendSkills.has(skillName);
  })
);
console.log("intersection =", sharedSkills);

const frontendOnly = new Set(
  [...frontendSkills].filter(function (skillName) {
    return !backendSkills.has(skillName);
  })
);
console.log("frontend minus backend =", frontendOnly);

const backendOnly = new Set(
  [...backendSkills].filter(function (skillName) {
    return !frontendSkills.has(skillName);
  })
);
console.log("backend minus frontend =", backendOnly);
console.log("difference is directional =", frontendOnly.size !== backendOnly.size);

const symmetricDifference = new Set([...frontendOnly, ...backendOnly]);
console.log("symmetric difference =", symmetricDifference);

// ---- OUTPUT ----
// intersection = Set(1) { 'javascript' }
// frontend minus backend = Set(3) { 'html', 'css', 'react' }
// backend minus frontend = Set(2) { 'node', 'sql' }
// difference is directional = true
// symmetric difference = Set(5) { 'html', 'css', 'react', 'node', 'sql' }

// ---- ANSWER ----
// Spread one set to an array and filter with the other set's .has(): keep matches for intersection, keep non-matches for difference.
