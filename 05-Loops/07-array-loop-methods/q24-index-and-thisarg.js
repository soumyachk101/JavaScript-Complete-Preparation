/* =============================================================
   05-Loops / 07-array-loop-methods / Q24
   ============================================================= */

// ---- QUESTION ----
// What are the second and third arguments every array callback receives?

// ---- BEKKHA (Bangla) ----
// forEach, map, filter, some, every — sobar callback pay
// (value, index, wholeArray). Index diye "prothom item" alada kora jay,
// ar wholeArray diye ager/porer element dekha jay (jemon duplicate
// remove). Ei extra argument gulo chup-chap chole ase — sei jonnoi
// map(parseInt) er moto trap hoy.

// ---- CODE ----
const cityList = ["Dhaka", "Khulna", "Dhaka", "Sylhet"];

cityList.forEach((currentCity, currentIndex, wholeArray) => {
  console.log(currentIndex, currentCity, "| total:", wholeArray.length);
});

// wholeArray diye duplicate remove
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

// ---- UTTOR (short answer) ----
// Callback pay (value, index, wholeArray) — index/array diye onek trick kora jay.
