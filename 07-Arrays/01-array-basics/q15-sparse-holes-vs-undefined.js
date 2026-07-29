/* =============================================================
   07-Arrays / 01-array-basics / Q15
   ============================================================= */

// ---- QUESTION ----
// Build one sparse array with a hole and one array with an explicit undefined
// value, then prove they are different even though both read back as undefined.

// ---- BEKKHA (Bangla) ----
// Hole mane index tai nei; explicit undefined mane index ache kintu value undefined.
// Dutai bracket read korle undefined dey, tai chokhe dhora pore na - ei jonno bipod.
// Alada korar upay: `in` operator, hasOwnProperty, Object.keys, ba console print.
// Trap: forEach ar map hole skip kore kintu explicit undefined-ke visit kore -
// mane same length hoyeo dui array-e alada result pabe.

// ---- CODE ----
const sparseRatings = [1, , 3];
const explicitRatings = [1, undefined, 3];

console.log("sparseRatings ->", sparseRatings, "| length ->", sparseRatings.length);
console.log("explicitRatings ->", explicitRatings, "| length ->", explicitRatings.length);

console.log("sparse[1] ->", sparseRatings[1]);
console.log("explicit[1] ->", explicitRatings[1]);

console.log("1 in sparseRatings ->", 1 in sparseRatings);
console.log("1 in explicitRatings ->", 1 in explicitRatings);

console.log("sparse keys ->", Object.keys(sparseRatings));
console.log("explicit keys ->", Object.keys(explicitRatings));

let sparseVisits = 0;
let explicitVisits = 0;
sparseRatings.forEach(function countSparse() { sparseVisits = sparseVisits + 1; });
explicitRatings.forEach(function countExplicit() { explicitVisits = explicitVisits + 1; });
console.log("forEach sparse visits ->", sparseVisits);
console.log("forEach explicit visits ->", explicitVisits);

// ---- OUTPUT ----
// sparseRatings -> [ 1, <1 empty item>, 3 ] | length -> 3
// explicitRatings -> [ 1, undefined, 3 ] | length -> 3
// sparse[1] -> undefined
// explicit[1] -> undefined
// 1 in sparseRatings -> false
// 1 in explicitRatings -> true
// sparse keys -> [ '0', '2' ]
// explicit keys -> [ '0', '1', '2' ]
// forEach sparse visits -> 2
// forEach explicit visits -> 3

// ---- UTTOR (short answer) ----
// Hole mane index nei, explicit undefined mane index ache value undefined.
// `in` ar forEach diye difference dhora jay.
