/* =============================================================
   09-Objects / 03-object-static-methods / Q14
   ============================================================= */

// ---- QUESTION ----
// What exactly does Object.freeze() prevent, and does it throw on failure?

// ---- BEKKHA (Bangla) ----
// Freeze korle notun property add, purono property change ba delete kichu-i hoy na.
// Non-strict mode-e cesta korle CHUP CHAP fail kore - error dey na, ei ta trap.
// Strict mode ("use strict") ba module-e TypeError chhore.
// Object.isFrozen() diye check kora jay.

// ---- CODE ----
const appConstants = Object.freeze({
  apiUrl: "https://api.example.com",
  maxRetry: 3,
});

appConstants.maxRetry = 99;
appConstants.newField = "add korar cesta";
delete appConstants.apiUrl;

console.log("freeze-er por =", appConstants);
console.log("isFrozen =", Object.isFrozen(appConstants));

"use strict";
try {
  const strictCheck = Object.freeze({ locked: 1 });
  Object.defineProperty(strictCheck, "locked", { value: 2 });
} catch (freezeError) {
  console.log("defineProperty-te error =", freezeError.constructor.name);
}

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// freeze add/update/delete shob atkay ar non-strict-e chup chap fail kore.
