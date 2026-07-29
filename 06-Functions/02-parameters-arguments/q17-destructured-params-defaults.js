/* =============================================================
   06-Functions / 02-parameters-arguments / Q17
   ============================================================= */

// ---- QUESTION ----
// How do you combine destructured parameters with default values, both for the
// inner properties and for the whole object?

// ---- BEKKHA (Bangla) ----
// Destructuring e dui joygay default lage:
// 1. Bhitorer property er default -> { pageSize = 10 } -- property missing hole chole.
// 2. Puro parameter er default -> = {} -- argument-i na dile chole.
// Shudhu bhitorer default dile, argument na diye call korle TypeError ase --
// "Cannot read properties of undefined" -- eta khub common bug.
// Aro mone rakho: null pathale = {} default fire kore NA, tai null e o crash hoy.

// ---- CODE ----
// Only inner defaults -> breaks when called with nothing
function fetchPageWrong({ pageNumber = 1, pageSize = 10 }) {
  return "page " + pageNumber + " size " + pageSize;
}
console.log("With object ->", fetchPageWrong({ pageNumber: 3 }));
try {
  console.log(fetchPageWrong());
} catch (error) {
  console.log("Caught error:", error.message);
}

// Inner defaults + whole-object default -> safe
function fetchPageRight({ pageNumber = 1, pageSize = 10, sortBy = "createdAt" } = {}) {
  console.log("pageNumber:", pageNumber, "| pageSize:", pageSize, "| sortBy:", sortBy);
}
fetchPageRight();
fetchPageRight({ pageSize: 50 });
fetchPageRight({ pageNumber: 2, pageSize: 25, sortBy: "price" });

// null still breaks it -> default only fires on undefined
try {
  fetchPageRight(null);
} catch (error) {
  console.log("Caught error with null:", error.message);
}

// Renaming plus default together
function showTheme({ colorMode: activeMode = "light", fontScale: activeScale = 1 } = {}) {
  console.log("activeMode:", activeMode, "| activeScale:", activeScale);
}
showTheme();
showTheme({ colorMode: "dark" });

// ---- OUTPUT ----
// With object -> page 3 size 10
// Caught error: Cannot read properties of undefined (reading 'pageNumber')
// pageNumber: 1 | pageSize: 10 | sortBy: createdAt
// pageNumber: 1 | pageSize: 50 | sortBy: createdAt
// pageNumber: 2 | pageSize: 25 | sortBy: price
// Caught error with null: Cannot read properties of null (reading 'pageNumber')
// activeMode: light | activeScale: 1
// activeMode: dark | activeScale: 1

// ---- UTTOR (short answer) ----
// Bhitorer property er default ar puro object er "= {}" default -- duitoi lagbe.
// Nahole argument chara call korle destructuring TypeError ase.
