/* =============================================================
   06-Functions / 04-scope-and-closure / Q01
   ============================================================= */

// ---- QUESTION ----
// What is global scope, and can a variable declared at the top of a file be read from inside any function?

// ---- BEKKHA (Bangla) ----
// Global scope mane holo shobcheye baiirer scope, jekhane theke pura program variable ta dekhte pare.
// Top level e declare kora variable function er bhitor theke o read kora jay, karon scope chain baire khoje.
// Kintu Node er CommonJS file e top-level var/let/const asole "module scope" e thake, globalThis e boshe na.
// Common bug: bhaba je top-level var manei window/globalThis property -> Node e ta false, tai globalThis.x undefined ashe.
// Real global banate hole globalThis.someName = value likhte hoy.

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

// ---- UTTOR (short answer) ----
// Top-level variable shob function theke read kora jay, kintu Node e seta module scope, true global noy.
// True global chaile globalThis.name = value use koro.
