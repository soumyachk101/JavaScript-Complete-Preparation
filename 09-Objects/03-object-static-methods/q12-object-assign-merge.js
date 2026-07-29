/* =============================================================
   09-Objects / 03-object-static-methods / Q12
   ============================================================= */

// ---- QUESTION ----
// When merging several objects, which source wins for a duplicate key?

// ---- BEKKHA (Bangla) ----
// Object.assign(target, a, b, c) baa theke dan dike ek ek kore copy kore.
// Tai same key thakle SESH-er source jite jay - por-er ta age-r take chape dey.
// Default value + user override pattern-e ei order-tai kaje lage:
// Object.assign({}, defaults, userChoices).

// ---- CODE ----
const defaultConfig = { theme: "light", language: "en", debug: false };
const teamConfig = { language: "bn" };
const userConfig = { theme: "dark" };

const finalConfig = Object.assign({}, defaultConfig, teamConfig, userConfig);
console.log("final =", finalConfig);

const reversedOrder = Object.assign({}, userConfig, defaultConfig);
console.log("order ulte dile =", reversedOrder);

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// Baa theke dan copy hoy, tai duplicate key-te sesher source jite jay.
