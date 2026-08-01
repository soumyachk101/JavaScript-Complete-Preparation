/* =============================================================
   12-ES6-Features / 05-spread-and-rest / Q05
   ============================================================= */

// ---- QUESTION ----
// When merging two objects with spread, e.g. { ...defaults, ...overrides },
// which object's keys win if both define the same property?

// ---- EXPLANATION ----
// Object literals are built left to right, and a later property with the
// same key simply overwrites the earlier one - spread properties follow that
// same rule. So { ...defaults, ...overrides } lets overrides win because it
// is spread second. Flip the order and defaults would win instead. This is
// the standard way to layer configuration: base values first, then patches.

// ---- CODE ----
const defaults = { theme: "light", fontSize: 14, showSidebar: true };
const overrides = { fontSize: 18 };

const overridesWin = { ...defaults, ...overrides };
const defaultsWin = { ...overrides, ...defaults };

console.log("defaults     :", defaults);
console.log("overrides    :", overrides);
console.log("overridesWin :", overridesWin);
console.log("defaultsWin  :", defaultsWin);

// ---- OUTPUT ----
// defaults     : { theme: 'light', fontSize: 14, showSidebar: true }
// overrides    : { fontSize: 18 }
// overridesWin : { theme: 'light', fontSize: 18, showSidebar: true }
// defaultsWin  : { fontSize: 14, theme: 'light', showSidebar: true }

// ---- ANSWER ----
// The object spread last in the literal wins on shared keys, because object
// literals apply properties left to right and later ones overwrite earlier ones.
