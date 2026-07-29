/* =============================================================
   09-Objects / 05-nested-objects-and-json / Q08
   ============================================================= */

// ---- QUESTION ----
// Why use ?? instead of || for default values?

// ---- EXPLANATION ----
// || falls back whenever the left side is falsy, so 0, "" and false all get
// replaced — usually a bug, because those are real user choices.
// ?? falls back only for null and undefined, which is what "no value" means.
// Real-world use: reading numeric settings such as a retry count of 0.
// The common trap: ?? cannot be mixed directly with || or && in the same
// expression without parentheses; the engine throws a SyntaxError.

// ---- CODE ----
const displaySettings = { itemsPerPage: 0, title: "", darkMode: false };

console.log("|| replaces zero =", displaySettings.itemsPerPage || 20);
console.log("?? keeps zero =", displaySettings.itemsPerPage ?? 20);

console.log("|| replaces empty string =", displaySettings.title || "Untitled");
console.log("?? keeps empty string =", displaySettings.title ?? "Untitled");

console.log("missing key falls back =", displaySettings.language ?? "en");

const explicitNull = { timeoutSeconds: null };
console.log("null falls back too =", explicitNull.timeoutSeconds ?? 30);

console.log("mixing needs parentheses =", (displaySettings.darkMode ?? true) || "fallback");

// ---- OUTPUT ----
// || replaces zero = 20
// ?? keeps zero = 0
// || replaces empty string = Untitled
// ?? keeps empty string = 
// missing key falls back = en
// null falls back too = 30
// mixing needs parentheses = fallback

// ---- ANSWER ----
// ?? only replaces null and undefined, so valid falsy values like 0, "" and
// false survive, while || would wrongly replace them.
