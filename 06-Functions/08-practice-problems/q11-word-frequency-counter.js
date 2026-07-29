/* =============================================================
   06-Functions / 08-practice-problems / Q11
   ============================================================= */

// ---- QUESTION ----
// Write a function that takes a sentence and returns an object mapping each
// word to how many times it appears.

// ---- EXPLANATION ----
// Take an empty object, then for each word do `map[word] = (map[word] || 0) +
// 1` -- without `|| 0`, the first time it would be `undefined + 1` giving NaN.
// Using regex match instead of split automatically drops punctuation.
// Common bug: `match()` returns null if nothing matches, so without an `||
// []` fallback, an empty string would crash.

// ---- CODE ----
function countWordFrequency(sentenceText) {
  const frequencyMap = {};
  const wordList = sentenceText.toLowerCase().match(/[a-z']+/g) || [];

  for (const singleWord of wordList) {
    frequencyMap[singleWord] = (frequencyMap[singleWord] || 0) + 1;
  }
  return frequencyMap;
}

const sampleSentence = "the cat and the dog and the bird";
const frequencyResult = countWordFrequency(sampleSentence);

console.log("frequency ->", frequencyResult);
console.log("times 'the' appears ->", frequencyResult.the);
console.log("empty sentence ->", countWordFrequency(""));

// ---- OUTPUT ----
// frequency -> { the: 3, cat: 1, and: 2, dog: 1, bird: 1 }
// times 'the' appears -> 3
// empty sentence -> {}

// ---- ANSWER ----
// Use an object as a counter and remember the `(map[key] || 0) + 1` pattern.
// match() can return null, so an `|| []` fallback is needed.
