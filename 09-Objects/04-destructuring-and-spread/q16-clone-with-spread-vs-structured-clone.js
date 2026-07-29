/* =============================================================
   09-Objects / 04-destructuring-and-spread / Q16
   ============================================================= */

// ---- QUESTION ----
// When should you use structuredClone() instead of a spread copy?

// ---- EXPLANATION ----
// Spread is a fast one-level copy; structuredClone() walks the whole tree and
// rebuilds every nested object, so the clone shares nothing with the original.
// Use spread for flat objects and structuredClone for deeply nested state you
// intend to edit.
// Common trap: structuredClone cannot copy functions, DOM nodes or symbols and
// throws a DataCloneError, so it is not a drop-in replacement for every object.

// ---- CODE ----
const projectState = {
  projectName: "atlas",
  team: { lead: "Nadia", size: 4 },
  tagList: ["internal", "q3"],
};

const shallowCopy = { ...projectState };
const deepCopy = structuredClone(projectState);

console.log("shallow shares team?", shallowCopy.team === projectState.team);
console.log("deep shares team?   ", deepCopy.team === projectState.team);

deepCopy.team.size = 99;
deepCopy.tagList.push("archived");
console.log("original team.size:", projectState.team.size);
console.log("original tagList:", projectState.tagList);

// Functions cannot be structured-cloned.
const withCallback = { label: "job", run: function runJob() { return 1; } };
try {
  structuredClone(withCallback);
} catch (error) {
  console.log("caught:", error.name);
}
console.log("spread keeps the function:", typeof { ...withCallback }.run);

// ---- OUTPUT ----
// shallow shares team? true
// deep shares team?    false
// original team.size: 4
// original tagList: [ 'internal', 'q3' ]
// caught: DataCloneError
// spread keeps the function: function

// ---- ANSWER ----
// Use structuredClone when nested data must be fully independent; spread stays
// the choice for flat objects or when values like functions must survive.
