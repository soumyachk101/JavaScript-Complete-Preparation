/* =============================================================
   09-Objects / 03-object-static-methods / Q11
   ============================================================= */

// ---- QUESTION ----
// How do you make a copy of an object with Object.assign()?

// ---- EXPLANATION ----
// Object.assign({}, source) — the first argument is the TARGET, and
// everything gets copied there.
// Passing an empty {} gives you a new object, keeping the original safe.
// Mistakenly writing Object.assign(source, extra) changes the SOURCE
// itself — that's the trap.
// The return value is the target itself, not something new.

// ---- CODE ----
const defaultSettings = { theme: "light", fontSize: 14 };

const copiedSettings = Object.assign({}, defaultSettings);
copiedSettings.theme = "dark";

console.log("original =", defaultSettings);
console.log("copy =", copiedSettings);
console.log("different objects? ->", defaultSettings !== copiedSettings);

const targetHolder = {};
const returnedValue = Object.assign(targetHolder, defaultSettings);
console.log("return === target ->", returnedValue === targetHolder);

// ---- OUTPUT ----
// original = { theme: 'light', fontSize: 14 }
// copy = { theme: 'dark', fontSize: 14 }
// different objects? -> true
// return === target -> true

// ---- ANSWER ----
// Object.assign({}, src) gives you a copy; the first argument is the target, and it gets mutated.
