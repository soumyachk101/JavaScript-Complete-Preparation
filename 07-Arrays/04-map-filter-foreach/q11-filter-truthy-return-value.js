/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q11
   ============================================================= */

// ---- QUESTION ----
// Does the filter() callback have to return exactly true or false?

// ---- BEKKHA (Bangla) ----
// Na, filter() return value-ke truthy/falsy hisebe dekhe.
// 0, "", null, undefined, NaN -> falsy, tai element bad jabe.
// Non-zero number ba non-empty string -> truthy, tai element thakbe.
// Trap: length return korle 0-length string chup-chap bad hoye jabe.

// ---- CODE ----
const cityNames = ["Kolkata", "", "Delhi", "", "Siliguri"];

const truthyFiltered = cityNames.filter(function (currentCity) {
  return currentCity.length;
});
const strictFiltered = cityNames.filter(function (currentCity) {
  return currentCity.length > 0;
});

console.log("length return korle ->", truthyFiltered);
console.log("boolean return korle ->", strictFiltered);
console.log("dutoi eki result? ->", truthyFiltered.length === strictFiltered.length);

// ---- OUTPUT ----
// length return korle -> [ 'Kolkata', 'Delhi', 'Siliguri' ]
// boolean return korle -> [ 'Kolkata', 'Delhi', 'Siliguri' ]
// dutoi eki result? -> true

// ---- UTTOR (short answer) ----
// filter() truthy/falsy dekhe, tai 0 ba "" return korlei element bad jay.
