/* =============================================================
   09-Objects / 03-object-static-methods / Q05
   ============================================================= */

// ---- QUESTION ----
// What is the practical difference between for...in and Object.keys()?

// ---- BEKKHA (Bangla) ----
// for...in prototype chain-er enumerable property-o dekhay, Object.keys() sudhu own.
// Tai jodi keu prototype-e kichu jog kore dey, for...in loop-e extra key dhuke jabe.
// Object.keys() nirapod ar array dey, tai map/filter chain kora jay.
// Modern rule: object loop-e Object.keys/entries use koro, for...in ediye chalo.

// ---- CODE ----
const baseTemplate = { sharedFlag: true };
const derivedConfig = Object.create(baseTemplate);
derivedConfig.ownName = "config-1";
derivedConfig.ownVersion = 2;

const forInKeys = [];
for (const currentKey in derivedConfig) forInKeys.push(currentKey);

console.log("for...in keys =", forInKeys);
console.log("Object.keys  =", Object.keys(derivedConfig));
console.log("sharedFlag pawa gelo for-in-e ->", forInKeys.includes("sharedFlag"));

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// for...in inherited key-o ane, Object.keys sudhu own key-r array dey.
