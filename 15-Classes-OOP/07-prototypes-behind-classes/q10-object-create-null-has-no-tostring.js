/* =============================================================
   15-Classes-OOP / 07-prototypes-behind-classes / Q10
   ============================================================= */

// ---- QUESTION ----
// What is special about an object made with Object.create(null)?

// ---- EXPLANATION ----
// It has NO prototype at all, so its chain is empty from the very first step.
// That means no `toString`, no `hasOwnProperty`, no `valueOf` -> the inherited
// helpers everybody assumes are simply missing.
// It is genuinely useful as a pure dictionary, because a key like "toString" or
// "constructor" cannot collide with anything inherited.
// The trap is calling `someMap.hasOwnProperty(key)` on it and crashing; use
// `Object.prototype.hasOwnProperty.call(someMap, key)` instead.

// ---- CODE ----
const normalDictionary = {};
const bareDictionary = Object.create(null);

normalDictionary.apple = 10;
bareDictionary.apple = 10;

console.log("normal prototype is Object.prototype?", Object.getPrototypeOf(normalDictionary) === Object.prototype);
console.log("bare prototype:", Object.getPrototypeOf(bareDictionary));
console.log("normal inherits toString?", typeof normalDictionary.toString);
console.log("bare inherits toString?", typeof bareDictionary.toString);

try {
  bareDictionary.hasOwnProperty("apple");
} catch (error) {
  console.log("calling hasOwnProperty on it:", error.message);
}

console.log("safe check instead:", Object.prototype.hasOwnProperty.call(bareDictionary, "apple"));
console.log("bare keys still work:", Object.keys(bareDictionary));

// ---- OUTPUT ----

// ---- ANSWER ----
// Object.create(null) makes a prototype-less object, so it inherits nothing and the
// usual built-in methods are unavailable on it.
