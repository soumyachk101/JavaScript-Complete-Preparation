/* =============================================================
   07-Arrays / 05-reduce / Q10
   ============================================================= */

// ---- QUESTION ----
// How do you count how many students passed using reduce() instead of filter().length?

// ---- BEKKHA (Bangla) ----
// Accumulator-e ekta counter rakhi ar condition satisfy korle 1 jog kori.
// Condition false hole accumulator ojotha na bodle-i return kore di.
// filter().length beshi porishkar, kintu reduce() ek-bar-i array ghore.
// Boolean-ke number-e convert kore (condition ? 1 : 0) - eta common trick.

// ---- CODE ----
const markList = [35, 78, 92, 40, 66];

const passCount = markList.reduce(function (runningCount, currentMark) {
  return currentMark >= 50 ? runningCount + 1 : runningCount;
}, 0);

const passCountWithFilter = markList.filter(function (currentMark) {
  return currentMark >= 50;
}).length;

console.log("reduce diye passCount ->", passCount);
console.log("filter diye passCount ->", passCountWithFilter);

// ---- OUTPUT ----
// reduce diye passCount -> 3
// filter diye passCount -> 3

// ---- UTTOR (short answer) ----
// reduce()-e counter accumulator rekhe condition mile 1 jog korle count pawa jay.
