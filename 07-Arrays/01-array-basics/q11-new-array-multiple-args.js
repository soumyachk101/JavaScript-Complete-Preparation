/* =============================================================
   07-Arrays / 01-array-basics / Q11
   ============================================================= */

// ---- QUESTION ----
// Compare new Array(3) with new Array(3, 4) and print both arrays plus their
// lengths to show the inconsistent behaviour of the Array constructor.

// ---- BEKKHA (Bangla) ----
// Array constructor-er niyom dui rokom: ek ta number dile seta length hoye jay,
// kintu ekadhik argument dile shob gulo element hoye jay.
// Tai new Array(3) length 3 er khali array, ar new Array(3, 4) holo [3, 4] - length 2.
// Trap: dynamic value diye new Array(userCount) likhle, userCount 1 hole ekta khali
// array pabe, 2 hole [ ... ] onno rokom - ei inconsistency bug er karon.
// Aro kharap: new Array(2.5) direct RangeError dey karon length integer hote hobe.

// ---- CODE ----
const lengthOnlyArray = new Array(3);
const twoValueArray = new Array(3, 4);

console.log("new Array(3) ->", lengthOnlyArray, "| length ->", lengthOnlyArray.length);
console.log("new Array(3, 4) ->", twoValueArray, "| length ->", twoValueArray.length);
console.log("new Array('3') ->", new Array("3"), "| length ->", new Array("3").length);

try {
  const brokenArray = new Array(2.5);
  console.log("never printed ->", brokenArray);
} catch (err) {
  console.log("new Array(2.5) error ->", err.message);
}

// ---- OUTPUT ----
// new Array(3) -> [ <3 empty items> ] | length -> 3
// new Array(3, 4) -> [ 3, 4 ] | length -> 2
// new Array('3') -> [ '3' ] | length -> 1
// new Array(2.5) error -> Invalid array length

// ---- UTTOR (short answer) ----
// Ek number dile length, ekadhik dile element - constructor inconsistent.
// Bhogno length (2.5) dile RangeError.
