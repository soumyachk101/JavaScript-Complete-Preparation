/* =============================================================
   05-Loops / 07-array-loop-methods / Q17
   ============================================================= */

// ---- QUESTION ----
// What does flatMap do that map alone cannot?

// ---- EXPLANATION ----
// flatMap = map + flat(1) combined. When the callback returns an ARRAY for
// each element instead of a single value, map alone would give you an
// array-of-arrays; flatMap unwraps that one level. Clever trick: returning
// an empty array [] drops that element entirely — so flatMap can act as
// map and filter combined. Remember it only unwraps 1 level.

// ---- CODE ----
const sentenceList = ["hello world", "good morning"];

console.log("using map:", sentenceList.map((currentSentence) => currentSentence.split(" ")));
console.log("using flatMap:", sentenceList.flatMap((currentSentence) => currentSentence.split(" ")));

// map + filter combined
const numberList = [1, 2, 3, 4];
const doubledEvenList = numberList.flatMap((currentNumber) =>
  currentNumber % 2 === 0 ? [currentNumber * 2] : []
);
console.log("doubling the even ones:", doubledEvenList);

// ---- OUTPUT ----
// using map: [ [ 'hello', 'world' ], [ 'good', 'morning' ] ]
// using flatMap: [ 'hello', 'world', 'good', 'morning' ]
// doubling the even ones: [ 4, 8 ]

// ---- ANSWER ----
// flatMap = map + flat(1); returning [] drops the element, so it can filter too.
