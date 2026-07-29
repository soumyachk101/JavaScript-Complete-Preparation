/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q11
   ============================================================= */

// ---- QUESTION ----
// Does the filter() callback have to return exactly true or false?

// ---- EXPLANATION ----
// No, filter() treats the return value as truthy/falsy.
// 0, "", null, undefined, NaN -> falsy, so the element gets dropped.
// A non-zero number or non-empty string -> truthy, so the element stays.
// Trap: returning length means a 0-length string silently gets dropped.

// ---- CODE ----
const cityNames = ["Kolkata", "", "Delhi", "", "Siliguri"];

const truthyFiltered = cityNames.filter(function (currentCity) {
  return currentCity.length;
});
const strictFiltered = cityNames.filter(function (currentCity) {
  return currentCity.length > 0;
});

console.log("returning length ->", truthyFiltered);
console.log("returning boolean ->", strictFiltered);
console.log("are both the same result? ->", truthyFiltered.length === strictFiltered.length);

// ---- OUTPUT ----
// returning length -> [ 'Kolkata', 'Delhi', 'Siliguri' ]
// returning boolean -> [ 'Kolkata', 'Delhi', 'Siliguri' ]
// are both the same result? -> true

// ---- ANSWER ----
// filter() checks truthy/falsy, so returning 0 or "" will drop the element.
