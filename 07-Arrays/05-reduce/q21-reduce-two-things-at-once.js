/* =============================================================
   07-Arrays / 05-reduce / Q21
   ============================================================= */

// ---- QUESTION ----
// How do you compute sum, count and max in a single reduce() pass?

// ---- BEKKHA (Bangla) ----
// Accumulator hisebe ekta OBJECT nile ek-sathe koyekta jinis track kora jay.
// Ek bar-i array ghure, tai teen bar loop chalanor cheye efficient.
// Initial value-te protita field-er starting value dite bhulbe na.
// Trap: object-ta jodi beshi boro hoy, code porhte kothin - tokhon alada loop-i bhalo.

// ---- CODE ----
const dailySales = [1200, 850, 2300, 640, 1750];

const salesSummary = dailySales.reduce(function (summary, currentSale) {
  summary.total = summary.total + currentSale;
  summary.count = summary.count + 1;
  summary.highest = Math.max(summary.highest, currentSale);
  return summary;
}, { total: 0, count: 0, highest: -Infinity });

salesSummary.average = salesSummary.total / salesSummary.count;

console.log("total ->", salesSummary.total);
console.log("count ->", salesSummary.count);
console.log("highest ->", salesSummary.highest);
console.log("average ->", salesSummary.average);

// ---- OUTPUT ----
// total -> 6740
// count -> 5
// highest -> 2300
// average -> 1348

// ---- UTTOR (short answer) ----
// Object accumulator nile ek pass-e sum, count, max shob ek-sathe pawa jay.
