/* =============================================================
   06-Functions / 08-practice-problems / Q13
   ============================================================= */

// ---- QUESTION ----
// Write one function that finds the longest word in a sentence and another that
// computes the average of a list of numbers using reduce.

// ---- BEKKHA (Bangla) ----
// `reduce` er kaj holo ekta list theke ekta value banano -- accumulator e
// ekhon porjonto sob theke boro word rakhi ar compare kore update kori.
// Average er khetre initial value 0 na dile khali array te reduce throw kore,
// ar length 0 hole divide kore NaN ashe -- tai guard rakha dorkar.
// Common bug: reduce e callback theke return na kora -> porer step e undefined ashe.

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

// ---- UTTOR (short answer) ----
// reduce e accumulator return korte bhulo na, ar initial value sob somoy dao.
// Khali list er jonno alada guard rakho, noyto NaN ashbe.
