/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q21
   ============================================================= */

// ---- QUESTION ----
// Does it matter whether you call filter() before map() or map() before filter()?

// ---- BEKKHA (Bangla) ----
// Haan, matter kore - dui dik theke result ar kaj duitoi alada hote pare.
// filter() age korle map()-er kaj kome jay (kom element transform hoy).
// Ar condition ta jodi transformed value-r upor hoy, tokhon map age lagbe.
// Rule: age chheke chhoto koro, tarpor transform koro - jodi condition original value-r upor hoy.

// ---- CODE ----
const markList = [30, 55, 80, 45, 91];
let filterFirstWork = 0;
let mapFirstWork = 0;

const filterThenMap = markList
  .filter(function (currentMark) { return currentMark >= 50; })
  .map(function (currentMark) { filterFirstWork = filterFirstWork + 1; return currentMark + 5; });

const mapThenFilter = markList
  .map(function (currentMark) { mapFirstWork = mapFirstWork + 1; return currentMark + 5; })
  .filter(function (currentMark) { return currentMark >= 50; });

console.log("filter then map ->", filterThenMap, "| map calls ->", filterFirstWork);
console.log("map then filter ->", mapThenFilter, "| map calls ->", mapFirstWork);

// ---- OUTPUT ----
// filter then map -> [ 60, 85, 96 ] | map calls -> 3
// map then filter -> [ 60, 85, 50, 96 ] | map calls -> 5

// ---- UTTOR (short answer) ----
// Order matter kore: age filter korle kom kaj hoy, ar result-o alada hote pare.
