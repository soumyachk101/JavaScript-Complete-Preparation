/* =============================================================
   09-Objects / 06-prototype-and-inheritance / Q09
   ============================================================= */

// ---- QUESTION ----
// What is the difference between hasOwnProperty and the `in` operator?

// ---- EXPLANATION ----
// hasOwnProperty answers only about the object's OWN keys and ignores the chain.
// The `in` operator answers about the whole chain, so it is true for inherited keys too.
// Real-world use: validating that a config object really supplied a value itself
// instead of picking up a default from its prototype.
// Common trap: an object made with Object.create(null) has no hasOwnProperty method
// at all, so call it as Object.prototype.hasOwnProperty.call(obj, key) or Object.hasOwn.

// ---- CODE ----
const baseConfiguration = { retryCount: 3 };
const requestConfiguration = Object.create(baseConfiguration);
requestConfiguration.timeoutMs = 2000;

console.log("own timeoutMs:", requestConfiguration.hasOwnProperty("timeoutMs"));
console.log("own retryCount:", requestConfiguration.hasOwnProperty("retryCount"));
console.log("'retryCount' in config:", "retryCount" in requestConfiguration);
console.log("'toString' in config:", "toString" in requestConfiguration);
console.log("own toString:", requestConfiguration.hasOwnProperty("toString"));
console.log("Object.hasOwn for retryCount:", Object.hasOwn(requestConfiguration, "retryCount"));

const bareDictionary = Object.create(null);
bareDictionary.currentKey = "value";
console.log("bare object has hasOwnProperty method:", typeof bareDictionary.hasOwnProperty);
console.log("safe check on bare object:", Object.prototype.hasOwnProperty.call(bareDictionary, "currentKey"));

// ---- OUTPUT ----
// own timeoutMs: true
// own retryCount: false
// 'retryCount' in config: true
// 'toString' in config: true
// own toString: false
// Object.hasOwn for retryCount: false
// bare object has hasOwnProperty method: undefined
// safe check on bare object: true

// ---- ANSWER ----
// hasOwnProperty checks own keys only; `in` checks the object plus its entire
// prototype chain.
