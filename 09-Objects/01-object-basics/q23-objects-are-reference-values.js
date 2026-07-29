/* =============================================================
   09-Objects / 01-object-basics / Q23
   ============================================================= */

// ---- QUESTION ----
// When you assign one object variable to another, are you copying the object?

// ---- EXPLANATION ----
// No. An object variable doesn't hold the object itself, it holds a
// REFERENCE (an address).
// Assigning only copies the address, so both names end up pointing at the same object.
// Changing it through one name shows up through the other name too — this
// is the biggest trap.
// And two separate objects with identical data are still === false, since their addresses differ.

// ---- CODE ----
const originalSettings = { theme: "light", fontSize: 14 };
const aliasSettings = originalSettings;

aliasSettings.theme = "dark";
console.log("original also changed =", originalSettings.theme);
console.log("same reference? ->", originalSettings === aliasSettings);

const lookAlikeSettings = { theme: "dark", fontSize: 14 };
console.log("same data but ->", originalSettings === lookAlikeSettings);

// ---- OUTPUT ----
// original also changed = dark
// same reference? -> true
// same data but -> false

// ---- ANSWER ----
// Assigning an object copies the reference, not the data — so both names point to the same object.
