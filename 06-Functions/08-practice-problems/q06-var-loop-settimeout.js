/* =============================================================
   06-Functions / 08-practice-problems / Q06
   ============================================================= */

// ---- QUESTION ----
// A loop declared with `var` schedules three setTimeout callbacks, and a second
// loop wraps each callback in an IIFE. What does each loop print, and why?

// ---- BEKKHA (Bangla) ----
// `var` function-scoped, tai puro loop e ekta matro `loopIndex` variable thake.
// setTimeout er callback gulo pore chole, tokhon loop sesh -> sob callback
// same final value 4 dekhe.
// IIFE version e proti iteration e argument hisebe value copy hoye notun scope
// toiri hoy, tai 1, 2, 3 thik thake.
// Common bug: mone kora "0 ms mane sathe sathe" -- na, sync code age sesh hoy.

// ---- CODE ----
for (var loopIndex = 1; loopIndex <= 3; loopIndex++) {
  setTimeout(function () {
    console.log("var loopIndex ->", loopIndex);
  }, 0);
}

for (var iifeIndex = 1; iifeIndex <= 3; iifeIndex++) {
  (function (capturedIndex) {
    setTimeout(function () {
      console.log("iife capturedIndex ->", capturedIndex);
    }, 0);
  })(iifeIndex);
}

console.log("sync line runs first");

// ---- OUTPUT ----
// sync line runs first
// var loopIndex -> 4
// var loopIndex -> 4
// var loopIndex -> 4
// iife capturedIndex -> 1
// iife capturedIndex -> 2
// iife capturedIndex -> 3

// ---- UTTOR (short answer) ----
// var er ekta shared binding thake, tai sob callback final value 4 pay.
// IIFE proti iteration e value copy kore alada scope banay.
