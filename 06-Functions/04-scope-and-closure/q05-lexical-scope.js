/* =============================================================
   06-Functions / 04-scope-and-closure / Q05
   ============================================================= */

// ---- QUESTION ----
// What is lexical scope, and does a function see variables from where it was written or from where it was called?

// ---- EXPLANATION ----
// Lexical scope means which variables a function sees is decided by where the code was WRITTEN.
// It doesn't depend on where it's CALLED from - JavaScript has no dynamic scope.
// So an inner function gets the outer function's variables, not the other way around.
// Common bug: keeping a variable with the same name in the caller function and
// assuming the called function will see it -> it doesn't, it sees the variable
// from where it was written.

// ---- CODE ----
const outerLevel = "outer value";

function parentFunction() {
  const parentLevel = "parent value";

  function childFunction() {
    const childLevel = "child value";
    console.log("child sees ->", childLevel, "|", parentLevel, "|", outerLevel);
  }

  childFunction();

  try {
    console.log(childLevel);
  } catch (error) {
    console.log("parent cannot see child ->", error.message);
  }
}

parentFunction();

const themeColor = "blue";

function showTheme() {
  console.log("showTheme sees themeColor ->", themeColor);
}

function callerWithOwnTheme() {
  const themeColor = "red";
  console.log("caller has its own themeColor ->", themeColor);
  showTheme();
}

callerWithOwnTheme();

// ---- OUTPUT ----
// child sees -> child value | parent value | outer value
// parent cannot see child -> childLevel is not defined
// caller has its own themeColor -> red
// showTheme sees themeColor -> blue

// ---- ANSWER ----
// JavaScript uses lexical scope - a function sees variables from where it was WRITTEN, not where it was called.
// So showTheme will always see blue.
