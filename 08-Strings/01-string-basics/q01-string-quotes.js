/* =============================================================
   08-Strings / 01-string-basics / Q01
   ============================================================= */

// ---- QUESTION ----
// Is there any real difference between a string written with single quotes and one written with double quotes?

// ---- EXPLANATION ----
// In JavaScript there is no behavior difference between 'single' and
// "double" quotes; both create exactly the same string value and type.
// The choice is purely a code style preference — the engine treats them
// identically. The trap is that many beginners think double quotes are
// some special separate type, but comparing with === proves both are
// exactly equal.

// ---- CODE ----
const singleQuotedName = 'Soumya';
const doubleQuotedName = "Soumya";

console.log("singleQuotedName ->", singleQuotedName);
console.log("doubleQuotedName ->", doubleQuotedName);
console.log("typeof singleQuotedName ->", typeof singleQuotedName);
console.log("typeof doubleQuotedName ->", typeof doubleQuotedName);
console.log("are both equal? ->", singleQuotedName === doubleQuotedName);

// ---- OUTPUT ----
// singleQuotedName -> Soumya
// doubleQuotedName -> Soumya
// typeof singleQuotedName -> string
// typeof doubleQuotedName -> string
// are both equal? -> true

// ---- ANSWER ----
// No difference at all, both are the same string. It's purely a style preference.
