/* =============================================================
   03-Operators / 04-logical-and-others / Q24
   ============================================================= */

// ---- QUESTION ----
// How does ?? compare to a JS default parameter, and when should you still
// write ?? inside the function body?

// ---- EXPLANATION ----
// A default parameter ("function f(x = 10)") only kicks in when the argument is
// UNDEFINED or omitted entirely - passing null explicitly skips the default and
// x becomes null.
// ?? inside the body catches BOTH null and undefined, which matters whenever the
// caller might legitimately pass null (very common with API responses and
// database rows, where a missing value is represented as null).
// Default parameters and ?? are not competitors - default parameters handle
// "argument not passed", and ?? handles "value is null or undefined" wherever it
// shows up, including deep inside an object.

// ---- CODE ----
function greetWithDefaultParam(userName = "Guest") {
  return `Hello, ${userName}`;
}
console.log(greetWithDefaultParam("Ada"));
console.log(greetWithDefaultParam(undefined));
console.log(greetWithDefaultParam(null), " (default parameter does NOT catch null)");

function greetWithNullishCoalescing(userName) {
  const resolvedName = userName ?? "Guest";
  return `Hello, ${resolvedName}`;
}
console.log(greetWithNullishCoalescing(undefined));
console.log(greetWithNullishCoalescing(null), " (?? DOES catch null)");

// Realistic case: an API row where a field is explicitly null.
function buildDisplayRecord(apiRow) {
  return {
    title: apiRow.title ?? "Untitled",
    retryCount: apiRow.retryCount ?? 0,
  };
}
console.log(buildDisplayRecord({ title: null, retryCount: null }));
console.log(buildDisplayRecord({ title: "Report", retryCount: 3 }));

// ---- OUTPUT ----
// Hello, Ada
// Hello, Guest
// Hello, null  (default parameter does NOT catch null)
// Hello, Guest
// Hello, Guest  (?? DOES catch null)
// { title: 'Untitled', retryCount: 0 }
// { title: 'Report', retryCount: 3 }

// ---- ANSWER ----
// A default parameter only fires on undefined/omitted arguments; ?? also
// catches an explicit null, so use ?? whenever null is a realistic input.
