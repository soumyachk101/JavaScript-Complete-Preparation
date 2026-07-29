/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q21
   ============================================================= */

// ---- QUESTION ----
// Does it matter whether you call filter() before map() or map() before filter()?

// ---- EXPLANATION ----
// Yes, it matters - both the amount of work and the result can differ depending on the order.
// Filtering first reduces map()'s workload (fewer elements get transformed).
// But if the condition depends on the transformed value, then map needs to go first.
// Rule: filter down first, then transform - if the condition is based on the original value.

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

// ---- ANSWER ----
// Order matters: filtering first does less work, and the result can also differ.
