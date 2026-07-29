/* =============================================================
   06-Functions / 08-practice-problems / Q13
   ============================================================= */

// ---- QUESTION ----
// Write one function that finds the longest word in a sentence and another that
// computes the average of a list of numbers using reduce.

// ---- EXPLANATION ----
// `reduce`'s job is to build one value from a list -- the accumulator holds
// the biggest word found so far, and we compare and update.
// For average, if the initial value isn't given as 0, reduce throws on an
// empty array, and if length is 0, dividing gives NaN -- so a guard is needed.
// Common bug: not returning from reduce's callback -> the next step gets undefined.

// ---- CODE ----
function findLongestWord(sentenceText) {
  return sentenceText.split(" ").reduce(function (longestSoFar, currentWord) {
    return currentWord.length > longestSoFar.length ? currentWord : longestSoFar;
  }, "");
}

function averageOf(numberList) {
  if (numberList.length === 0) {
    return 0;
  }
  const totalSum = numberList.reduce(function (runningTotal, currentNumber) {
    return runningTotal + currentNumber;
  }, 0);
  return totalSum / numberList.length;
}

console.log("longest ->", findLongestWord("functions make javascript powerful"));
console.log("longest ->", findLongestWord("a bb ccc"));
console.log("average ->", averageOf([10, 20, 30, 45]));
console.log("empty average ->", averageOf([]));

// ---- OUTPUT ----
// longest -> javascript
// longest -> ccc
// average -> 26.25
// empty average -> 0

// ---- ANSWER ----
// Don't forget to return the accumulator in reduce, and always give an initial value.
// Keep a separate guard for an empty list, otherwise you'll get NaN.
