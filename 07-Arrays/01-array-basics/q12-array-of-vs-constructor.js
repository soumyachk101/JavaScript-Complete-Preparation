/* =============================================================
   07-Arrays / 01-array-basics / Q12
   ============================================================= */

// ---- QUESTION ----
// Compare Array.of(7) with new Array(7) and explain why Array.of is the safer
// choice when the number of arguments can change.

// ---- EXPLANATION ----
// Array.of() was introduced in ES6 specifically to fix the Array constructor's weird behavior.
// Array.of(7) always gives [7], meaning whatever you pass becomes the element - it doesn't
// judge based on argument count.
// new Array(7), however, gives an empty array with length 7 - a completely different thing.
// Trap: if library code writes new Array(...values) and values happens to contain a single number,
// it suddenly creates an empty array - Array.of eliminates this bug entirely.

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

// ---- ANSWER ----
// Array.of() always turns the values into elements.
// new Array(number) creates a length - so Array.of is the safer choice.
