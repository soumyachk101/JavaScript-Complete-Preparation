/* =============================================================
   12-ES6-Features / 07-map-set-symbol-iterators / Q06
   ============================================================= */

// ---- QUESTION ----
// How do you count the entries in a Map versus counting the properties on a
// plain object?

// ---- EXPLANATION ----
// A Map tracks its entry count for you as a live size property - no
// counting required. A plain object has no built-in count at all; you have
// to derive one with Object.keys(obj).length (or Object.entries/values),
// which builds a temporary array of the object's own enumerable string
// keys just to measure it.

// ---- CODE ----
const settingsMap = new Map([
  ["theme", "dark"],
  ["language", "en"],
]);
const settingsObject = { theme: "dark", language: "en" };

console.log("map size:", settingsMap.size);
console.log("object key count:", Object.keys(settingsObject).length);

// a plain object has no built-in size property
console.log("object.size is:", settingsObject.size);
console.log("typeof object.size:", typeof settingsObject.size);

// ---- OUTPUT ----
// map size: 2
// object key count: 2
// object.size is: undefined
// typeof object.size: undefined

// ---- ANSWER ----
// Read map.size directly; for a plain object you must derive a count with
// Object.keys(obj).length, since objects have no built-in size property.
