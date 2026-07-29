/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q23
   ============================================================= */

// ---- QUESTION ----
// What does flat() do by default when called with no arguments?

// ---- BEKKHA (Bangla) ----
// flat() default-e SHUDHU ek level nested array khule dey.
// Tai [[1,2],[3,[4]]].flat() -> [1, 2, 3, [4]] - bhitor-er [4] theke-i jay.
// Original array bodlay na, notun array ashe.
// Bonus: flat() hole-o (empty slot) fele dey.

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

// ---- UTTOR (short answer) ----
// flat() default depth 1, tai shudhu ek level khole, gobhir nesting thake.
