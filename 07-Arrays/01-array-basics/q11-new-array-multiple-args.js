/* =============================================================
   07-Arrays / 01-array-basics / Q11
   ============================================================= */

// ---- QUESTION ----
// Compare new Array(3) with new Array(3, 4) and print both arrays plus their
// lengths to show the inconsistent behaviour of the Array constructor.

// ---- EXPLANATION ----
// The Array constructor behaves in two different ways: passing a single number makes it the length,
// but passing multiple arguments makes them all elements.
// So new Array(3) is an empty array with length 3, while new Array(3, 4) is [3, 4] - length 2.
// Trap: if you write new Array(userCount) with a dynamic value, when userCount is 1 you get an empty
// array, but when it's 2 you get [ ... ] - this inconsistency causes bugs.
// Even worse: new Array(2.5) throws a RangeError directly because length must be an integer.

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

// ---- ANSWER ----
// A single number sets the length, multiple numbers become elements - the constructor is inconsistent.
// A non-integer length (2.5) throws a RangeError.
