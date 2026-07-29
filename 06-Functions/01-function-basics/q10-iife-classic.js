/* =============================================================
   06-Functions / 01-function-basics / Q10
   ============================================================= */

// ---- QUESTION ----
// What is an IIFE and why do we wrap the function in parentheses?

// ---- BEKKHA (Bangla) ----
// IIFE mane Immediately Invoked Function Expression - likhar sathe sathe chole.
// Bracket-e mure dile JavaScript ota-ke declaration na bhebe expression bhabe,
// tar por `()` diye sathe sathe call kora jay.
// Iska labh: bhitorer variable global scope-e leak kore na.
// Bug: bracket na dile `function` diye line shuru hoy -> SyntaxError.

// ---- CODE ----
(function () {
  const secretToken = "abc-123";
  console.log("IIFE-r bhitor theke ->", secretToken);
})();

const configuredSettings = (function () {
  const environmentName = "production";
  return { environmentName: environmentName, isDebugOn: false };
})();

console.log("IIFE return korlo ->", configuredSettings);

try {
  console.log(secretToken);
} catch (caughtError) {
  console.log("baire theke access ->", caughtError.message);
}

// ---- OUTPUT ----
// IIFE-r bhitor theke -> abc-123
// IIFE return korlo -> { environmentName: 'production', isDebugOn: false }
// baire theke access -> secretToken is not defined

// ---- UTTOR (short answer) ----
// IIFE sathe sathe chole ar nijer private scope banay, variable leak hoy na.
