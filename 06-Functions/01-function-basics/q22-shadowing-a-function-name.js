/* =============================================================
   06-Functions / 01-function-basics / Q22
   ============================================================= */

// ---- QUESTION ----
// What happens when an inner scope declares a function with the same name as an outer one?

// ---- BEKKHA (Bangla) ----
// Bhitorer scope-e eki naam use korle ota outer-take shadow kore dey.
// Bhitor theke jotokkhon ache totokkhon shudhu local version-i pawa jay.
// Scope sesh hoye gele outer version abar age-r motoi kaj kore.
// Bug: parameter-er naam-o outer function-ke shadow korte pare -
// tokhon "not a function" error ashe, karon parameter-e string ache.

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

console.log(shadowByParameter("ami ekta string"));
console.log("scope sesh, outer thik ache ->", formatLabel("abar"));

// ---- OUTPUT ----
// INNER: hello
// OUTER: hello
// caught -> formatLabel is not a function
// scope sesh, outer thik ache -> OUTER: abar

// ---- UTTOR (short answer) ----
// Local naam outer-take dheke dey; parameter-eo shadow hoy, tai onno naam bhalo.
