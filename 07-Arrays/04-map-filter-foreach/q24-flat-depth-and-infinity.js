/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q24
   ============================================================= */

// ---- QUESTION ----
// How do you completely flatten an array when you do not know how deep it is?

// ---- BEKKHA (Bangla) ----
// flat(2) duita level khole, flat(3) tinta - kintu depth aage janle tobei.
// Depth jana na thakle flat(Infinity) dao - joto gobhir hok shob khule debe.
// Number.POSITIVE_INFINITY o same kaj kore.
// Trap: flat() shudhu ARRAY khole, object bhitor-er array khole na.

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

// ---- UTTOR (short answer) ----
// Depth jana na thakle flat(Infinity) diye puro nesting khola jay.
