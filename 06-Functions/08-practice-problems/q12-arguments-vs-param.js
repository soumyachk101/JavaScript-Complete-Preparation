/* =============================================================
   06-Functions / 08-practice-problems / Q12
   ============================================================= */

// ---- QUESTION ----
// A non-strict function reassigns its parameter and then reads `arguments[0]`.
// What is printed there, and what changes inside a strict-mode function?

// ---- BEKKHA (Bangla) ----
// Non-strict function e simple parameter list thakle `arguments` object ar
// parameter ekei sathe linked thake -- parameter change korle arguments[0] o change hoy.
// "use strict" dile ei link chole jay, arguments original value dhore rakhe.
// Arrow function e `arguments` nei-i, sekhane rest parameter (...allValues) lagbe.
// Common bug: arguments ke array vebe `.map()` call kora -- ota array-like matro.

// ---- CODE ----
function showArguments(firstValue) {
  console.log("before reassign, arguments[0] ->", arguments[0]);
  firstValue = "changed";
  console.log("after reassign, arguments[0] ->", arguments[0]);
  console.log("arguments.length ->", arguments.length);
  console.log("is real array ->", Array.isArray(arguments));
}
showArguments("original", "extra");

function strictShowArguments(firstValue) {
  "use strict";
  firstValue = "changed";
  console.log("strict arguments[0] ->", arguments[0]);
}
strictShowArguments("original");

const arrowVersion = (...allValues) => {
  console.log("rest values ->", allValues);
  console.log("rest is real array ->", Array.isArray(allValues));
};
arrowVersion("one", "two");

// ---- OUTPUT ----
// before reassign, arguments[0] -> original
// after reassign, arguments[0] -> changed
// arguments.length -> 2
// is real array -> false
// strict arguments[0] -> original
// rest values -> [ 'one', 'two' ]
// rest is real array -> true

// ---- UTTOR (short answer) ----
// Non-strict e arguments ar parameter linked, strict e nay.
// Aajkal arguments bhule giye rest parameter use koro -- oita asol array.
