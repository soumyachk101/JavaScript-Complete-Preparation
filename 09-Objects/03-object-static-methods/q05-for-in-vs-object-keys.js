/* =============================================================
   09-Objects / 03-object-static-methods / Q05
   ============================================================= */

// ---- QUESTION ----
// What is the practical difference between for...in and Object.keys()?

// ---- EXPLANATION ----
// for...in also shows enumerable properties from the prototype chain;
// Object.keys() only shows own properties.
// So if something is added to the prototype, a for...in loop picks up that extra key too.
// Object.keys() is safer and gives an array, so you can chain map/filter on it.
// Modern rule: use Object.keys/entries for looping over objects, avoid for...in.

// ---- CODE ----
const baseTemplate = { sharedFlag: true };
const derivedConfig = Object.create(baseTemplate);
derivedConfig.ownName = "config-1";
derivedConfig.ownVersion = 2;

const forInKeys = [];
for (const currentKey in derivedConfig) forInKeys.push(currentKey);

console.log("for...in keys =", forInKeys);
console.log("Object.keys  =", Object.keys(derivedConfig));
console.log("sharedFlag showed up in for-in ->", forInKeys.includes("sharedFlag"));

// ---- OUTPUT ----
// for...in keys = [ 'ownName', 'ownVersion', 'sharedFlag' ]
// Object.keys  = [ 'ownName', 'ownVersion' ]
// sharedFlag showed up in for-in -> true

// ---- ANSWER ----
// for...in also picks up inherited keys, Object.keys gives an array of only own keys.
