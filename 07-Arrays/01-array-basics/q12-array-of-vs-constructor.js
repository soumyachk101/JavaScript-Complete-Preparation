/* =============================================================
   07-Arrays / 01-array-basics / Q12
   ============================================================= */

// ---- QUESTION ----
// Compare Array.of(7) with new Array(7) and explain why Array.of is the safer
// choice when the number of arguments can change.

// ---- BEKKHA (Bangla) ----
// Array.of() ES6-e ana hoyeche shudhu Array constructor-er weird niyom thik korar jonno.
// Array.of(7) shob somoy [7] dey, mane ja pathabe tai element hobe - argument count
// judge kore na.
// new Array(7) kintu length 7 er khali array dey - purapuri alada jinis.
// Trap: library code-e new Array(...values) likhle values-e ekta number thakle
// hothat khali array toiri hoye jay - Array.of ei bug ta ekebare shesh kore dey.

// ---- CODE ----
const singleNumberViaOf = Array.of(7);
const singleNumberViaConstructor = new Array(7);

console.log("Array.of(7) ->", singleNumberViaOf, "| length ->", singleNumberViaOf.length);
console.log("new Array(7) ->", singleNumberViaConstructor, "| length ->", singleNumberViaConstructor.length);

console.log("Array.of(1, 2, 3) ->", Array.of(1, 2, 3));
console.log("new Array(1, 2, 3) ->", new Array(1, 2, 3));

const priceValues = [5];
console.log("Array.of(...priceValues) ->", Array.of(...priceValues));
console.log("new Array(...priceValues) ->", new Array(...priceValues));

// ---- OUTPUT ----
// Array.of(7) -> [ 7 ] | length -> 1
// new Array(7) -> [ <7 empty items> ] | length -> 7
// Array.of(1, 2, 3) -> [ 1, 2, 3 ]
// new Array(1, 2, 3) -> [ 1, 2, 3 ]
// Array.of(...priceValues) -> [ 5 ]
// new Array(...priceValues) -> [ <5 empty items> ]

// ---- UTTOR (short answer) ----
// Array.of() shob somoy value gulo element banay.
// new Array(number) length banay - tai Array.of nirapod.
