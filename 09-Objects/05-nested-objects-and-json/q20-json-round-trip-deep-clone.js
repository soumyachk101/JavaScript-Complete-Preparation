/* =============================================================
   09-Objects / 05-nested-objects-and-json / Q20
   ============================================================= */

// ---- QUESTION ----
// How does the JSON round trip work as a deep clone?

// ---- EXPLANATION ----
// JSON.parse(JSON.stringify(value)) rebuilds every level from text, so nested
// objects are new objects — unlike the spread operator, which copies only the
// top level and shares the inner references.
// Real-world use: a quick deep copy of plain configuration data.
// The common trap: it silently loses functions, undefined, Date objects, Map,
// Set and NaN, so it is safe only for pure JSON-compatible data.

// ---- CODE ----
const originalSettings = {
  theme: "dark",
  layout: { columns: 3, gutters: { left: 8, right: 8 } },
};

const shallowCopy = { ...originalSettings };
shallowCopy.layout.columns = 99;
console.log("spread shares the nested object =", originalSettings.layout.columns);

originalSettings.layout.columns = 3;
const deepCopy = JSON.parse(JSON.stringify(originalSettings));
deepCopy.layout.gutters.left = 100;
console.log("original after deep copy edit =", originalSettings.layout.gutters.left);
console.log("clone after deep copy edit =", deepCopy.layout.gutters.left);
console.log("different objects? ->", deepCopy.layout !== originalSettings.layout);

const lossyInput = { count: NaN, when: new Date("2024-01-15T10:30:00.000Z"), run() {} };
console.log("what survives =", JSON.parse(JSON.stringify(lossyInput)));

// ---- OUTPUT ----
// spread shares the nested object = 99
// original after deep copy edit = 8
// clone after deep copy edit = 100
// different objects? -> true
// what survives = { count: null, when: '2024-01-15T10:30:00.000Z' }

// ---- ANSWER ----
// Stringify then parse rebuilds every level, giving a real deep copy, but only
// for JSON-safe data — functions, Dates, Map/Set and NaN do not survive.
