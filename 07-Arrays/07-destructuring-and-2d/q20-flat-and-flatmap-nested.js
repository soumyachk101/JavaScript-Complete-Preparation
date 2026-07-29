/* =============================================================
   07-Arrays / 07-destructuring-and-2d / Q20
   ============================================================= */

// ---- QUESTION ----
// Flatten nested arrays with flat(), control how many levels are removed, and
// use flatMap() to map and flatten in a single pass.

// ---- EXPLANATION ----
// flat() removes ONE level of nesting by default; flat(2) removes two, and
// flat(Infinity) keeps going until nothing nested is left.
// flatMap(callback) is map() followed by one level of flat(), so a callback that
// returns an array contributes several elements, and returning [] drops the item.
// Both build a new array and leave the original untouched.
// Trap: flatMap only flattens ONE level, so returning nested arrays from the
// callback still leaves nesting behind - and flat() also removes empty holes.

// ---- CODE ----
const nestedNumbers = [1, [2, 3], [4, [5, [6, 7]]]];

// JSON.stringify is used here because console.log hides arrays nested too deep
console.log("Step 1 - nestedNumbers:", JSON.stringify(nestedNumbers));
console.log("Step 2 - flat() default depth 1:", JSON.stringify(nestedNumbers.flat()));
console.log("Step 2 - flat(2):", JSON.stringify(nestedNumbers.flat(2)));
console.log("Step 2 - flat(Infinity):", JSON.stringify(nestedNumbers.flat(Infinity)));
console.log("Step 3 - original untouched:", JSON.stringify(nestedNumbers));

// flatMap: one item can produce several
const sentenceList = ["arrays are fun", "flat map helps"];
console.log("Step 4 - flatMap split into words:", sentenceList.flatMap(function (currentSentence) {
  return currentSentence.split(" ");
}));

// Returning [] removes an item, returning [value] keeps it
const rawReadings = [12, -4, 8, -1];
console.log("Step 5 - filter and map together:", rawReadings.flatMap(function (currentReading) {
  return currentReading < 0 ? [] : [currentReading * 10];
}));

// flatMap only flattens one level
console.log("Step 6 - flatMap returning nested arrays:", JSON.stringify([1, 2].flatMap(function (currentNumber) {
  return [[currentNumber, currentNumber]];
})));

// flat() also drops holes
const sparseList = [1, , 3, [4, , 5]];
console.log("Step 7 - sparse before:", sparseList.length, sparseList);
console.log("Step 7 - flat() removed the holes:", sparseList.flat());

// ---- OUTPUT ----
// Step 1 - nestedNumbers: [1,[2,3],[4,[5,[6,7]]]]
// Step 2 - flat() default depth 1: [1,2,3,4,[5,[6,7]]]
// Step 2 - flat(2): [1,2,3,4,5,[6,7]]
// Step 2 - flat(Infinity): [1,2,3,4,5,6,7]
// Step 3 - original untouched: [1,[2,3],[4,[5,[6,7]]]]
// Step 4 - flatMap split into words: [ 'arrays', 'are', 'fun', 'flat', 'map', 'helps' ]
// Step 5 - filter and map together: [ 120, 80 ]
// Step 6 - flatMap returning nested arrays: [[1,1],[2,2]]
// Step 7 - sparse before: 4 [ 1, <1 empty item>, 3, [ 4, <1 empty item>, 5 ] ]
// Step 7 - flat() removed the holes: [ 1, 3, 4, 5 ]

// ---- ANSWER ----
// flat(depth) removes that many levels of nesting, and flat(Infinity) removes all.
// flatMap maps then flattens exactly one level, so returning [] drops an element.
