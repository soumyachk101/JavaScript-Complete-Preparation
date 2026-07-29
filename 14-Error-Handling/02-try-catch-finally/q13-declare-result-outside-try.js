/* =============================================================
   14-Error-Handling / 02-try-catch-finally / Q13
   ============================================================= */

// ---- QUESTION ----
// What is the standard pattern for keeping a value that was produced inside
// the try block?

// ---- EXPLANATION ----
// Declare the variable before the try statement with let, then assign to it
// inside try. The binding lives in the outer scope, so it survives.
// The catch block can assign a fallback to the same variable, which gives
// you one clear place where the final value is decided.
// Keep the try block itself as small as possible: only the risky call,
// so that catch cannot accidentally hide unrelated bugs.

// ---- CODE ----
function loadSettings(rawText) {
  let parsedSettings;
  try {
    parsedSettings = JSON.parse(rawText);
  } catch (error) {
    console.log("  parse failed with", error.name, "- using defaults");
    parsedSettings = { retries: 0, theme: "light" };
  }
  return parsedSettings;
}

console.log("good input:");
const goodSettings = loadSettings('{"retries":3,"theme":"dark"}');
console.log("  retries:", goodSettings.retries, "| theme:", goodSettings.theme);

console.log("bad input:");
const fallbackSettings = loadSettings("{ not json }");
console.log("  retries:", fallbackSettings.retries, "| theme:", fallbackSettings.theme);

// ---- OUTPUT ----
// good input:
//   retries: 3 | theme: dark
// bad input:
//   parse failed with SyntaxError - using defaults
//   retries: 0 | theme: light

// ---- ANSWER ----
// Declare the result variable outside try with let and assign inside, so the
// value is still readable after the try/catch finishes.
