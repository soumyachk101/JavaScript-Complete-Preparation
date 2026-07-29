/* =============================================================
   02-DataTypes / 04-objects-and-conversion / Q08
   ============================================================= */

// ---- QUESTION ----
// What does Object.freeze() do, and what does it not do?

// ---- EXPLANATION ----
// It makes an object's own properties read-only: writes are ignored in sloppy
// mode and throw in strict mode, and no properties can be added or removed.
// It is shallow - a nested object stays fully editable. To lock a whole tree
// you must freeze each level yourself.

// ---- CODE ----
"use strict";

const configuration = Object.freeze({
  apiUrl: "https://example.com",
  limits: { maxRetries: 3 },
});

try {
  configuration.apiUrl = "https://changed.com";
} catch (error) {
  console.log("writing to a frozen property:", error.constructor.name);
}

configuration.limits.maxRetries = 99;         // nested is NOT frozen

console.log("apiUrl unchanged:", configuration.apiUrl);
console.log("nested changed  :", configuration.limits.maxRetries);
console.log("isFrozen top    :", Object.isFrozen(configuration));
console.log("isFrozen nested :", Object.isFrozen(configuration.limits));

// ---- OUTPUT ----
// writing to a frozen property: TypeError
// apiUrl unchanged: https://example.com
// nested changed  : 99
// isFrozen top    : true
// isFrozen nested : false

// ---- ANSWER ----
// It locks the object's own properties but is shallow, so nested objects stay
// editable.
