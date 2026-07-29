/* =============================================================
   06-Functions / 04-scope-and-closure / Q10
   ============================================================= */

// ---- QUESTION ----
// What error do you get when you read a let or const variable before its declaration line, and why?

// ---- EXPLANATION ----
// let and const are also hoisted, but their values aren't initialized - they stay in the Temporal Dead Zone (TDZ).
// Reading inside the TDZ gives ReferenceError: Cannot access 'name' before initialization.
// This message is different from "is not defined" - it means the variable exists but isn't ready yet.
// Common bug: calling a function at the top of the file that uses a const
// config declared lower down -> TDZ crash.
// This is actually helpful - a TDZ error catches bugs faster than var's undefined.

// ---- CODE ----
try {
  console.log(userEmail);
} catch (error) {
  console.log("let TDZ error name ->", error.name);
  console.log("let TDZ error message ->", error.message);
}

let userEmail = "soumya@example.com";
console.log("after declaration, userEmail ->", userEmail);

try {
  console.log(maxRetryCount);
} catch (error) {
  console.log("const TDZ error message ->", error.message);
}

const maxRetryCount = 3;
console.log("after declaration, maxRetryCount ->", maxRetryCount);

try {
  console.log(neverDeclaredValue);
} catch (error) {
  console.log("never declared message ->", error.message);
}

// ---- OUTPUT ----
// let TDZ error name -> ReferenceError
// let TDZ error message -> Cannot access 'userEmail' before initialization
// after declaration, userEmail -> soumya@example.com
// const TDZ error message -> Cannot access 'maxRetryCount' before initialization
// after declaration, maxRetryCount -> 3
// never declared message -> neverDeclaredValue is not defined

// ---- ANSWER ----
// Before the declaration line, let/const are in the TDZ, so a "Cannot access before initialization" ReferenceError appears.
// If never declared at all, "is not defined" appears instead.
