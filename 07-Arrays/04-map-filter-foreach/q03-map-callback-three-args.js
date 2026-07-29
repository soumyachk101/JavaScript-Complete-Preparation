/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q03
   ============================================================= */

// ---- QUESTION ----
// What three arguments does the map() callback receive on every iteration?

// ---- BEKKHA (Bangla) ----
// Callback pay (element, index, wholeArray) - ei tin-ta argument.
// Beshirbhag somoy shudhu element lage, tai baki duita likhi na.
// Kintu index dorkar hole second parameter nite hobe, skip kora jay na.
// Third argument holo puro array-tai, kom lage kintu ache.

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

// ---- UTTOR (short answer) ----
// Callback pay (element, index, array); index chaile second parameter likhte hobe.
