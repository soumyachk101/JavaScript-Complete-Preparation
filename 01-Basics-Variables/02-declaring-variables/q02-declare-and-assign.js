/* =============================================================
   01-Basics-Variables / 02-declaring-variables / Q02
   ============================================================= */

// ---- QUESTION ----
// What are the three keywords used to create a variable, and what does each line
// of a declaration actually mean?

// ---- BEKKHA (Bangla) ----
// Teenta keyword: var (purono), let (badlanor jonno), const (na badlanor jonno).
// Ekta declaration-e duita bhag ache: keyword + naam (declaration), ar
// = value (initialization). Duita ek sathe likhle "declare and initialize".
// Notun code-e var use kora hoy na; default const, dorkar hole let.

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

// ---- UTTOR (short answer) ----
// var, let, const -- keyword + naam holo declaration, = value holo
// initialization.
