/* =============================================================
   05-Loops / 07-array-loop-methods / Q24
   ============================================================= */

// ---- QUESTION ----
// What are the second and third arguments every array callback receives?

// ---- EXPLANATION ----
// forEach, map, filter, some, every — all of their callbacks receive
// (value, index, wholeArray). The index lets you single out "the first
// item", and wholeArray lets you look at nearby elements (like removing
// duplicates). These extra arguments are passed silently — that's exactly
// why the map(parseInt) trap happens.

// ---- CODE ----
const cityList = ["Dhaka", "Khulna", "Dhaka", "Sylhet"];

cityList.forEach((currentCity, currentIndex, wholeArray) => {
  console.log(currentIndex, currentCity, "| total:", wholeArray.length);
});

// using wholeArray to remove duplicates
const uniqueCityList = cityList.filter(
  (currentCity, currentIndex, wholeArray) => wholeArray.indexOf(currentCity) === currentIndex
);
console.log("Unique:", uniqueCityList);

// ---- OUTPUT ----
// 0 Dhaka | total: 4
// 1 Khulna | total: 4
// 2 Dhaka | total: 4
// 3 Sylhet | total: 4
// Unique: [ 'Dhaka', 'Khulna', 'Sylhet' ]

// ---- ANSWER ----
// The callback receives (value, index, wholeArray) — index/array enable many useful tricks.
