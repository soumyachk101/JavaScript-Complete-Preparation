/* =============================================================
   09-Objects / 04-destructuring-and-spread / Q14
   ============================================================= */

// ---- QUESTION ----
// When two spreads contain the same key, which value survives?

// ---- EXPLANATION ----
// The last write wins. Keys are copied in source order, so anything appearing
// later overwrites the same key written earlier.
// That is why defaults are spread FIRST and overrides LAST; flip the order and
// your defaults silently win instead.
// Common trap: an explicit key placed before a spread can be overwritten by that
// spread, and a later "key: undefined" does overwrite with undefined.

// ---- CODE ----
const baseUser = { role: "viewer", active: true, region: "IN" };
const overrideUser = { role: "admin", region: "US" };

console.log("base then override:", { ...baseUser, ...overrideUser });
console.log("override then base:", { ...overrideUser, ...baseUser });

// A literal key after the spread wins.
console.log("literal after spread:", { ...baseUser, role: "editor" });

// A literal key before the spread loses.
console.log("literal before spread:", { role: "editor", ...baseUser });

// undefined written later still overwrites a real value.
console.log("undefined overwrites:", { ...baseUser, role: undefined });

// ---- OUTPUT ----
// base then override: { role: 'admin', active: true, region: 'US' }
// override then base: { role: 'viewer', region: 'IN', active: true }
// literal after spread: { role: 'editor', active: true, region: 'IN' }
// literal before spread: { role: 'viewer', active: true, region: 'IN' }
// undefined overwrites: { role: undefined, active: true, region: 'IN' }

// ---- ANSWER ----
// The value written last wins, so spread defaults first and overrides last;
// even an explicit undefined later replaces the earlier value.
