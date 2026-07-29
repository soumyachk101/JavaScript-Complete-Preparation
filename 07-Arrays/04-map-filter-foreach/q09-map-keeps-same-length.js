/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q09
   ============================================================= */

// ---- QUESTION ----
// Can map() be used to remove unwanted items from an array?

// ---- EXPLANATION ----
// No. The output length of map() always equals the input length.
// If you write an if in the callback and don't return anything in the else case,
// undefined gets placed there, the item isn't removed.
// To actually drop items, you need filter() - that's the right tool.
// Rule: to change the length -> use filter; to change the values -> use map.

// ---- CODE ----
const markList = [35, 78, 92, 40];

const mapAttempt = markList.map(function (currentMark) {
  if (currentMark >= 50) {
    return currentMark;
  }
});
const filterCorrect = markList.filter(function (currentMark) {
  return currentMark >= 50;
});

console.log("attempt with map ->", mapAttempt, "| length ->", mapAttempt.length);
console.log("correct with filter ->", filterCorrect, "| length ->", filterCorrect.length);

// ---- OUTPUT ----
// attempt with map -> [ undefined, 78, 92, undefined ] | length -> 4
// correct with filter -> [ 78, 92 ] | length -> 2

// ---- ANSWER ----
// map() doesn't change the length; to drop items you need to use filter().
