/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q24
   ============================================================= */

// ---- QUESTION ----
// How do you completely flatten an array when you do not know how deep it is?

// ---- EXPLANATION ----
// flat(2) unwraps two levels, flat(3) unwraps three - but only if you know the depth beforehand.
// If you don't know the depth, use flat(Infinity) - it unwraps as deep as it goes.
// Number.POSITIVE_INFINITY works the same way.
// Trap: flat() only unwraps ARRAYs, it doesn't unwrap arrays nested inside objects.

// ---- CODE ----
const deepMenu = [1, [2, [3, [4, [5]]]]];

console.log("flat() ->", deepMenu.flat());
console.log("flat(2) ->", deepMenu.flat(2));
console.log("flat(3) ->", deepMenu.flat(3));
console.log("flat(Infinity) ->", deepMenu.flat(Infinity));
console.log("original unchanged ->", deepMenu);

// ---- OUTPUT ----
// flat() -> [ 1, 2, [ 3, [ 4, [Array] ] ] ]
// flat(2) -> [ 1, 2, 3, [ 4, [ 5 ] ] ]
// flat(3) -> [ 1, 2, 3, 4, [ 5 ] ]
// flat(Infinity) -> [ 1, 2, 3, 4, 5 ]
// original unchanged -> [ 1, [ 2, [ 3, [Array] ] ] ]

// ---- ANSWER ----
// If you don't know the depth, use flat(Infinity) to unwrap all the nesting.
