/* =============================================================
   07-Arrays / 01-array-basics / Q23
   ============================================================= */

// ---- QUESTION ----
// Use fill() with start and end arguments to overwrite only part of an array, and
// show how negative start/end values are counted from the end.

// ---- BEKKHA (Bangla) ----
// fill(value, start, end) mane start index theke shuru kore end-er ager index
// porjonto bhorat kore - end index nijei include hoy na (half-open range).
// Tai fill(0, 1, 3) index 1 ar 2 bodlay, index 3 chuye-o dekhe na.
// Negative value dile length theke hisheb hoy, jemon -2 mane length - 2.
// Trap: end-ke "shesh index" bhebe likhle ek ta element kom bhorbe -
// ei off-by-one bhul shob theke common.

// ---- CODE ----
const weekSlots = [1, 2, 3, 4, 5, 6];
weekSlots.fill(0, 1, 3);
console.log("fill(0, 1, 3) ->", weekSlots);

const bookingRows = [1, 2, 3, 4, 5, 6];
bookingRows.fill(9, 3);
console.log("fill(9, 3) no end ->", bookingRows);

const negativeRange = [1, 2, 3, 4, 5, 6];
negativeRange.fill(7, -2);
console.log("fill(7, -2) ->", negativeRange);

const bothNegative = [1, 2, 3, 4, 5, 6];
bothNegative.fill(8, -4, -2);
console.log("fill(8, -4, -2) ->", bothNegative);

const outOfRange = [1, 2, 3];
outOfRange.fill(5, 10, 20);
console.log("fill(5, 10, 20) nothing changes ->", outOfRange);

// ---- OUTPUT ----
// fill(0, 1, 3) -> [ 1, 0, 0, 4, 5, 6 ]
// fill(9, 3) no end -> [ 1, 2, 3, 9, 9, 9 ]
// fill(7, -2) -> [ 1, 2, 3, 4, 7, 7 ]
// fill(8, -4, -2) -> [ 1, 2, 8, 8, 5, 6 ]
// fill(5, 10, 20) nothing changes -> [ 1, 2, 3 ]

// ---- UTTOR (short answer) ----
// fill(value, start, end) start theke end-er ager porjonto bhore, end bad jay.
// Negative index length theke gona hoy.
