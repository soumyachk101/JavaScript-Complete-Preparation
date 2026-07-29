/* =============================================================
   06-Functions / 08-practice-problems / Q11
   ============================================================= */

// ---- QUESTION ----
// Write a function that takes a sentence and returns an object mapping each
// word to how many times it appears.

// ---- BEKKHA (Bangla) ----
// Ekta khali object nao, tarpor protita word er jonno `map[word] = (map[word] || 0) + 1`
// koro -- `|| 0` na dile prothom bar `undefined + 1` hoye NaN ashe.
// Split er bodole regex match use korle punctuation apnatei baad pore jay.
// Common bug: `match()` kichu na pele null return kore, tai `|| []` fallback
// na dile khali string e crash kore.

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

// ---- UTTOR (short answer) ----
// Object ke counter hisebe use koro ar `(map[key] || 0) + 1` pattern mone rakho.
// match() null dite pare, tai `|| []` fallback lagbe.
