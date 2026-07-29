/* =============================================================
   06-Functions / 01-function-basics / Q22
   ============================================================= */

// ---- QUESTION ----
// What happens when an inner scope declares a function with the same name as an outer one?

// ---- EXPLANATION ----
// Using the same name in an inner scope shadows the outer one.
// While inside that scope, only the local version is accessible.
// Once the scope ends, the outer version works as before.
// Bug: a parameter name can also shadow an outer function -
// then a "not a function" error appears because the parameter holds a string.

// ---- CODE ----
function formatLabel(inputText) {
  return "OUTER: " + inputText;
}

function runInnerScope() {
  function formatLabel(inputText) {
    return "INNER: " + inputText;
  }
  return formatLabel("hello");
}

console.log(runInnerScope());
console.log(formatLabel("hello"));

function shadowByParameter(formatLabel) {
  try {
    return formatLabel("hello");
  } catch (caughtError) {
    return "caught -> " + caughtError.message;
  }
}

console.log(shadowByParameter("I am a string"));
console.log("scope ended, outer is fine ->", formatLabel("again"));

// ---- OUTPUT ----
// INNER: hello
// OUTER: hello
// caught -> formatLabel is not a function
// scope ended, outer is fine -> OUTER: again

// ---- ANSWER ----
// A local name hides the outer one; a parameter can shadow it too, so using a different name is better.
