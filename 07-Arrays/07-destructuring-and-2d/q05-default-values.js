/* =============================================================
   07-Arrays / 07-destructuring-and-2d / Q05
   ============================================================= */

// ---- QUESTION ----
// Give destructured variables a fallback value, and show exactly which missing
// values trigger that fallback and which ones do not.

// ---- EXPLANATION ----
// Writing = someValue inside the pattern sets a default for that position.
// The default fires ONLY when the value found there is undefined.
// null, 0, "" and false are real values, so they are kept and the default is skipped.
// Trap: people expect the default to cover "empty" values in general, but null
// slips straight through - that is the single most common destructuring surprise.

// ---- CODE ----
const partialSettings = [null, 0, undefined];

console.log("Step 1 - source array:", partialSettings);

const [themeName = "light", fontSize = 16, language = "english"] = partialSettings;
console.log("Step 2 - themeName (null kept)  :", themeName);
console.log("Step 2 - fontSize (0 kept)      :", fontSize);
console.log("Step 2 - language (undefined ->):", language);

// A missing position counts as undefined, so the default applies
const [pageTitle = "Untitled"] = [];
console.log("Step 3 - missing element uses default:", pageTitle);

// A default can be computed, and it is only evaluated when it is needed
function buildFallbackName() {
  console.log("Step 4 - buildFallbackName() actually ran");
  return "guest";
}
const [presentName = buildFallbackName()] = ["Nadia"];
console.log("Step 4 - presentName:", presentName);

const [absentName = buildFallbackName()] = [];
console.log("Step 4 - absentName:", absentName);

// ---- OUTPUT ----
// Step 1 - source array: [ null, 0, undefined ]
// Step 2 - themeName (null kept)  : null
// Step 2 - fontSize (0 kept)      : 0
// Step 2 - language (undefined ->): english
// Step 3 - missing element uses default: Untitled
// Step 4 - presentName: Nadia
// Step 4 - buildFallbackName() actually ran
// Step 4 - absentName: guest

// ---- ANSWER ----
// A destructuring default only replaces undefined, never null, 0, "" or false.
// Defaults are lazy - the expression runs only when the value really is missing.
