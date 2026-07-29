/* =============================================================
   09-Objects / 08-practice-problems / Q18
   ============================================================= */

// ---- QUESTION ----
// Write a function that counts how many times each word appears in a sentence.

// ---- EXPLANATION ----
// Lowercase the text, split it into words, and increment a counter per word.
// The trap is `counts[word] + 1` on a first sighting: undefined plus 1 is NaN,
// so start from `(counts[word] ?? 0) + 1`.
// Splitting on a single space also leaves punctuation attached, which is why a
// small regex split is safer for real text.

// ---- CODE ----
function wordFrequency(inputText) {
  const wordList = inputText.toLowerCase().match(/[a-z]+/g) ?? [];
  const frequencyMap = {};
  for (const currentWord of wordList) {
    frequencyMap[currentWord] = (frequencyMap[currentWord] ?? 0) + 1;
  }
  return frequencyMap;
}

const sentenceText = "the cat sat on the mat, the mat was warm.";
const frequencies = wordFrequency(sentenceText);

console.log("word list =", sentenceText.toLowerCase().match(/[a-z]+/g));
console.log("frequencies =", frequencies);
console.log("count of 'the' =", frequencies.the);
console.log("distinct words =", Object.keys(frequencies).length);

// ---- OUTPUT ----
// word list = [
//   'the',  'cat', 'sat',
//   'on',   'the', 'mat',
//   'the',  'mat', 'was',
//   'warm'
// ]
// frequencies = { the: 3, cat: 1, sat: 1, on: 1, mat: 2, was: 1, warm: 1 }
// count of 'the' = 3
// distinct words = 7

// ---- ANSWER ----
// Split into lowercase words and increment with (map[word] ?? 0) + 1 so the first sighting does not become NaN.
