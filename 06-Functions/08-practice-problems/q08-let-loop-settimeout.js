/* =============================================================
   06-Functions / 08-practice-problems / Q08
   ============================================================= */

// ---- QUESTION ----
// Two loops schedule setTimeout callbacks, one using `let` and one using `var`.
// What is the exact printed order and which values appear?

// ---- BEKKHA (Bangla) ----
// `let` proti iteration e notun binding toiri kore, tai protita callback nijer
// copy dhore rakhe -> 1, 2, 3.
// `var` function-scoped, ekta matro binding -> sob callback final 4 dekhe.
// Sob setTimeout 0 ms holeo synchronous code age sesh hoy, tai "both loops
// registered" line ta shurute chape.
// Common bug: `let` ke shudhu "modern var" bhaba -- asol partokko holo per-iteration binding.

// ---- CODE ----
for (let letIndex = 1; letIndex <= 3; letIndex++) {
  setTimeout(function () {
    console.log("let letIndex ->", letIndex);
  }, 0);
}

for (var varIndex = 1; varIndex <= 3; varIndex++) {
  setTimeout(function () {
    console.log("var varIndex ->", varIndex);
  }, 0);
}

console.log("both loops registered");

// ---- OUTPUT ----
// both loops registered
// let letIndex -> 1
// let letIndex -> 2
// let letIndex -> 3
// var varIndex -> 4
// var varIndex -> 4
// var varIndex -> 4

// ---- UTTOR (short answer) ----
// let proti iteration e notun binding dey, var ekta shared binding dey.
// Sync code sob somoy timer callback er age sesh hoy.
