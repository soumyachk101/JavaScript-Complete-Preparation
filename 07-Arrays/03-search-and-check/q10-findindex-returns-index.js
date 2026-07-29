/* =============================================================
   07-Arrays / 03-search-and-check / Q10
   ============================================================= */

// ---- QUESTION ----
// Use findIndex() to locate the position of the first failing test score, and show
// the difference between find() returning undefined and findIndex() returning -1.

// ---- EXPLANATION ----
// findIndex() takes a predicate but returns its INDEX instead of the ELEMENT.
// If nothing matches, it returns -1, just like indexOf(), not undefined.
// You need the index when you have to update or splice at that position.
// Trap: the value 0 is a valid index, so writing if (foundIndex) would miss the first element.
// Always check with foundIndex !== -1, not plain truthiness.

// ---- CODE ----
const testScores = [88, 72, 35, 91, 20];
const passingMark = 40;

console.log("Step 1 - test scores:", testScores);
console.log("Step 2 - passing mark:", passingMark);

const firstFailIndex = testScores.findIndex((score) => score < passingMark);
console.log("Step 3 - index of first failing score:", firstFailIndex);
console.log("Step 4 - that score is:", testScores[firstFailIndex]);

const firstNegativeIndex = testScores.findIndex((score) => score < 0);
console.log("Step 5 - index of first negative score:", firstNegativeIndex);

const firstNegativeValue = testScores.find((score) => score < 0);
console.log("Step 6 - find() for the same thing:", firstNegativeValue);

const topScoreIndex = testScores.findIndex((score) => score > 80);
console.log("Step 7 - index of first score above 80:", topScoreIndex);
console.log("Step 8 - wrong check if(topScoreIndex):", Boolean(topScoreIndex));
console.log("Step 9 - right check topScoreIndex !== -1:", topScoreIndex !== -1);

const updatedScores = [...testScores];
updatedScores[firstFailIndex] = passingMark;
console.log("Step 10 - scores after fixing the first fail:", updatedScores);

// ---- OUTPUT ----
// Step 1 - test scores: [ 88, 72, 35, 91, 20 ]
// Step 2 - passing mark: 40
// Step 3 - index of first failing score: 2
// Step 4 - that score is: 35
// Step 5 - index of first negative score: -1
// Step 6 - find() for the same thing: undefined
// Step 7 - index of first score above 80: 0
// Step 8 - wrong check if(topScoreIndex): false
// Step 9 - right check topScoreIndex !== -1: true
// Step 10 - scores after fixing the first fail: [ 88, 72, 40, 91, 20 ]

// ---- ANSWER ----
// findIndex() gives the index and -1 if not found; find() gives the element and undefined if not found.
// Index 0 is valid, so don't use truthiness - always check with `!== -1`.
