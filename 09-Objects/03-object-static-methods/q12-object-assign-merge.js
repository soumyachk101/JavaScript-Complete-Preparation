/* =============================================================
   09-Objects / 03-object-static-methods / Q12
   ============================================================= */

// ---- QUESTION ----
// When merging several objects, which source wins for a duplicate key?

// ---- EXPLANATION ----
// Object.assign(target, a, b, c) copies from left to right, one at a time.
// So for a duplicate key, the LAST source wins — a later one overrides an earlier one.
// This exact order is useful for the "defaults + user override" pattern:
// Object.assign({}, defaults, userChoices).

// ---- CODE ----
const defaultConfig = { theme: "light", language: "en", debug: false };
const teamConfig = { language: "bn" };
const userConfig = { theme: "dark" };

const finalConfig = Object.assign({}, defaultConfig, teamConfig, userConfig);
console.log("final =", finalConfig);

const reversedOrder = Object.assign({}, userConfig, defaultConfig);
console.log("with the order reversed =", reversedOrder);

// ---- OUTPUT ----
// final = { theme: 'dark', language: 'bn', debug: false }
// with the order reversed = { theme: 'light', language: 'en', debug: false }

// ---- ANSWER ----
// Copying happens left to right, so for a duplicate key, the last source wins.
