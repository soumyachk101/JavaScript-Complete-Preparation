/* =============================================================
   06-Functions / 04-scope-and-closure / Q01
   ============================================================= */

// ---- QUESTION ----
// What is global scope, and can a variable declared at the top of a file be read from inside any function?

// ---- EXPLANATION ----
// Global scope means the outermost scope, from where the entire program can see the variable.
// A variable declared at the top level can be read from inside a function too, because the scope chain looks outward.
// But in a Node CommonJS file, top-level var/let/const actually live in "module scope", not on globalThis.
// Common bug: assuming a top-level var means a window/globalThis property --
// that's false in Node, so globalThis.x comes back undefined.
// To create a real global, you must write globalThis.someName = value.

// ---- CODE ----
var appName = "JavaScript Full Course";
const courseYear = 2026;

function printCourseInfo() {
  console.log("inside function, appName ->", appName);
  console.log("inside function, courseYear ->", courseYear);
}

printCourseInfo();
console.log("outside function, appName ->", appName);

globalThis.siteOwner = "Soumya";

function printOwner() {
  console.log("real global via globalThis ->", siteOwner);
}

printOwner();
console.log("is appName on globalThis? ->", "appName" in globalThis);
console.log("is siteOwner on globalThis? ->", "siteOwner" in globalThis);

// ---- OUTPUT ----
// inside function, appName -> JavaScript Full Course
// inside function, courseYear -> 2026
// outside function, appName -> JavaScript Full Course
// real global via globalThis -> Soumya
// is appName on globalThis? -> false
// is siteOwner on globalThis? -> true

// ---- ANSWER ----
// A top-level variable can be read from any function, but in Node it's module scope, not true global.
// For a true global, use globalThis.name = value.
