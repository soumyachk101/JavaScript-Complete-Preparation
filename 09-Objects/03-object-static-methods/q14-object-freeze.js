/* =============================================================
   09-Objects / 03-object-static-methods / Q14
   ============================================================= */

// ---- QUESTION ----
// What exactly does Object.freeze() prevent, and does it throw on failure?

// ---- EXPLANATION ----
// Once frozen, you can't add a new property, change an existing one, or
// delete anything.
// Trying in non-strict mode fails SILENTLY — no error, and that's the trap.
// In strict mode ("use strict") or a module, it throws a TypeError.
// You can check with Object.isFrozen().

// ---- CODE ----
const appConstants = Object.freeze({
  apiUrl: "https://api.example.com",
  maxRetry: 3,
});

appConstants.maxRetry = 99;
appConstants.newField = "trying to add";
delete appConstants.apiUrl;

console.log("after freeze =", appConstants);
console.log("isFrozen =", Object.isFrozen(appConstants));

"use strict";
try {
  const strictCheck = Object.freeze({ locked: 1 });
  Object.defineProperty(strictCheck, "locked", { value: 2 });
} catch (freezeError) {
  console.log("error from defineProperty =", freezeError.constructor.name);
}

// ---- OUTPUT ----
// after freeze = { apiUrl: 'https://api.example.com', maxRetry: 3 }
// isFrozen = true
// error from defineProperty = TypeError

// ---- ANSWER ----
// freeze blocks add/update/delete entirely, and fails silently in non-strict mode.
