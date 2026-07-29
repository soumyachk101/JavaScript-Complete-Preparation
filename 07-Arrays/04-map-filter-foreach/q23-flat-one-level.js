/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q23
   ============================================================= */

// ---- QUESTION ----
// What does flat() do by default when called with no arguments?

// ---- EXPLANATION ----
// By default, flat() unwraps ONLY one level of nested arrays.
// So [[1,2],[3,[4]]].flat() -> [1, 2, 3, [4]] - the inner [4] stays as is.
// It doesn't change the original array, it returns a new one.
// Bonus: flat() also drops holes (empty slots).

// ---- CODE ----
const classGroups = [["Riya", "Arnab"], ["Sneha"], ["Bikash", ["Tapas"]]];

const oneLevelFlat = classGroups.flat();

console.log("original ->", classGroups);
console.log("flat() ->", oneLevelFlat);
console.log("last item still array? ->", Array.isArray(oneLevelFlat[oneLevelFlat.length - 1]));

// ---- OUTPUT ----
// original -> [ [ 'Riya', 'Arnab' ], [ 'Sneha' ], [ 'Bikash', [ 'Tapas' ] ] ]
// flat() -> [ 'Riya', 'Arnab', 'Sneha', 'Bikash', [ 'Tapas' ] ]
// last item still array? -> true

// ---- ANSWER ----
// flat() has a default depth of 1, so it only unwraps one level, leaving deeper nesting intact.
