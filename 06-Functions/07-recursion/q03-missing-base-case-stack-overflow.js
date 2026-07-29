/* =============================================================
   06-Functions / 07-recursion / Q03
   ============================================================= */

// ---- QUESTION ----
// What error does JavaScript throw when a recursive function has no base case, and how do you catch it?

// ---- BEKKHA (Bangla) ----
// Prottek function call call stack e ekta frame nay; stack er size limited.
// Base case na thakle frame jomte thake ar stack bhore giye RangeError throw hoy.
// Eta "Maximum call stack size exceeded" naame porichito, mane stack overflow.
// WHY: bujhte hobe je infinite recursion crash kore, silently hang kore na.
// Common bug: error message text Node version bhede bodlay, tai `.name` check kora safe.

// ---- CODE ----
function infiniteRecursion(depthCounter) {
  return infiniteRecursion(depthCounter + 1); // base case nei, iccha kore
}

try {
  infiniteRecursion(1);
} catch (caughtError) {
  console.log("Caught error name: " + caughtError.name);
  console.log("Is it a RangeError? " + (caughtError instanceof RangeError));
}

console.log("Program is still alive because we caught the error");

// ---- OUTPUT ----
// Caught error name: RangeError
// Is it a RangeError? true
// Program is still alive because we caught the error

// ---- UTTOR (short answer) ----
// Base case chhara recursion call stack bhore fele ar RangeError throw kore.
// try/catch e `caughtError.name` dekhle version-independent thake.
