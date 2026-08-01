/* =============================================================
   12-ES6-Features / 08-modern-syntax-round-up / Q03
   ============================================================= */

// ---- QUESTION ----
// What do the logical assignment operators `||=`, `&&=`, and `??=` do, and
// how does each one's short-circuit condition differ?

// ---- EXPLANATION ----
// These combine a logical check with assignment, only writing a new value
// when the check passes: `a ||= b` assigns `b` to `a` only if `a` is falsy;
// `a &&= b` assigns `b` to `a` only if `a` is truthy; `a ??= b` assigns `b`
// to `a` only if `a` is null/undefined. They save writing `a = a || b` etc.
// by hand. Trap: like their non-assignment counterparts, `||=` also
// overwrites falsy-but-valid values such as `0`, which `??=` will not.

// ---- CODE ----
// ||= : assign only if currently falsy
let volumeLevel = 0;
volumeLevel ||= 50;
console.log("0 ||= 50 ->", volumeLevel); // 0 is falsy, gets overwritten

let userName = "Priya";
userName ||= "Guest";
console.log('"Priya" ||= "Guest" ->', userName); // truthy, stays

// &&= : assign only if currently truthy
let sessionToken = "abc123";
sessionToken &&= sessionToken.toUpperCase();
console.log('"abc123" &&= toUpperCase() ->', sessionToken);

let missingToken = null;
missingToken &&= "should not run";
console.log("null &&= ... ->", missingToken); // stays null, right side skipped

// ??= : assign only if currently null/undefined
let retryCount = 0;
retryCount ??= 3;
console.log("0 ??= 3 ->", retryCount); // 0 is not nullish, stays 0

let maxRetries;
maxRetries ??= 3;
console.log("undefined ??= 3 ->", maxRetries);

// ---- OUTPUT ----
// 0 ||= 50 -> 50
// "Priya" ||= "Guest" -> Priya
// "abc123" &&= toUpperCase() -> ABC123
// null &&= ... -> null
// 0 ??= 3 -> 0
// undefined ??= 3 -> 3

// ---- ANSWER ----
// `||=` assigns on falsy, `&&=` assigns on truthy, `??=` assigns on
// null/undefined only - pick `??=` when 0/""/false are valid existing values.
