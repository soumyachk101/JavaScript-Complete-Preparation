/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q03
   ============================================================= */

// ---- QUESTION ----
// What three arguments does the map() callback receive on every iteration?

// ---- EXPLANATION ----
// The callback receives (element, index, wholeArray) - these three arguments.
// Most of the time only the element is needed, so we skip writing the other two.
// But if you need the index, you must take the second parameter - it can't be skipped in between.
// The third argument is the whole array itself - rarely needed, but it exists.

// ---- CODE ----
const cityNames = ["Kolkata", "Delhi", "Mumbai"];

const detailList = cityNames.map(function (currentCity, currentIndex, wholeArray) {
  console.log("element ->", currentCity, "| index ->", currentIndex, "| array length ->", wholeArray.length);
  return currentCity.toUpperCase();
});

console.log("detailList ->", detailList);

// ---- OUTPUT ----
// element -> Kolkata | index -> 0 | array length -> 3
// element -> Delhi | index -> 1 | array length -> 3
// element -> Mumbai | index -> 2 | array length -> 3
// detailList -> [ 'KOLKATA', 'DELHI', 'MUMBAI' ]

// ---- ANSWER ----
// The callback receives (element, index, array); if you need the index, you must write the second parameter.
