/* =============================================================
   14-Error-Handling / 04-built-in-error-types / Q02
   ============================================================= */

// ---- QUESTION ----
// What error does JavaScript throw when you try to call a value that is not a
// function?

// ---- EXPLANATION ----
// A TypeError means "this value is the wrong type for what you asked".
// Calling something with parentheses only works on functions, so calling a
// number, a string or undefined throws a TypeError straight away.
// The common trap is a typo in a method name: the property lookup succeeds and
// returns undefined, and only the call fails, so the message names the thing
// you called and not the object you looked it up on.

// ---- CODE ----
const retryLimit = 42;

try {
  retryLimit();
} catch (error) {
  console.log("name       :", error.name);
  console.log("constructor:", error.constructor.name);
  console.log("message    :", error.message);
}

const stringHelpers = { toUpper: (text) => text.toUpperCase() };

console.log("typeof a missing method:", typeof stringHelpers.toLower);

try {
  stringHelpers.toLower("hello");
} catch (error) {
  console.log("typo call throws:", error.name);
}

// ---- OUTPUT ----
// name       : TypeError
// constructor: TypeError
// message    : retryLimit is not a function
// typeof a missing method: undefined
// typo call throws: TypeError

// ---- ANSWER ----
// Calling a non-function throws a TypeError, and a misspelled method name is
// the everyday cause because the missing property is simply undefined.
