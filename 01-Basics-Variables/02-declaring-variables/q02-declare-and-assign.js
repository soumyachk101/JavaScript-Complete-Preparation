/* =============================================================
   01-Basics-Variables / 02-declaring-variables / Q02
   ============================================================= */

// ---- QUESTION ----
// What are the three keywords used to create a variable, and what does each line
// of a declaration actually mean?

// ---- EXPLANATION ----
// Three keywords: var (old), let (for changing), const (for not changing).
// A declaration has two parts: keyword + name (declaration), and
// = value (initialization). Writing both together is "declare and initialize".
// In new code var isn't used; default to const, and use let when needed.

// ---- CODE ----
var oldStyleCounter = 0;
let currentTemperature = 28;
const cityName = "Kolkata";

console.log("var oldStyleCounter =", oldStyleCounter);
console.log("let currentTemperature =", currentTemperature);
console.log("const cityName =", cityName);

currentTemperature = 31;
console.log("let can be reassigned, now =", currentTemperature);

console.log("Report:", cityName, "is at", currentTemperature, "degrees");

// ---- OUTPUT ----
// var oldStyleCounter = 0
// let currentTemperature = 28
// const cityName = Kolkata
// let can be reassigned, now = 31
// Report: Kolkata is at 31 degrees

// ---- ANSWER ----
// var, let, const -- keyword + name is the declaration, = value is the
// initialization.
