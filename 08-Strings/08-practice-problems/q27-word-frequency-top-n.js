/* =============================================================
   08-Strings / 08-practice-problems / Q27
   ============================================================= */

// ---- QUESTION ----
// Write a function that returns the N most frequent words in a piece of text,
// ignoring case and punctuation.

// ---- EXPLANATION ----
// Four stages: normalise (lowercase and strip punctuation), split into words,
// count them in a Map, then sort the entries by count and slice the top N.
// A Map keeps insertion order, which makes the sort stable enough that words
// with equal counts stay in the order they were first seen.
// Trap 1: without stripping punctuation, "dog." and "dog" count as two
// different words, and without lowercasing so do "The" and "the".
// Trap 2: sort mutates the array it is called on, so sort the fresh array
// returned by [...counts] rather than any shared data.

// ---- CODE ----
function wordFrequencyTopN(inputText, topCount) {
  const cleanedText = inputText.toLowerCase().replace(/[^a-z0-9\s]/g, "");
  const words = cleanedText.split(/\s+/).filter((word) => word.length > 0);
  const frequencyMap = new Map();

  for (const currentWord of words) {
    frequencyMap.set(currentWord, (frequencyMap.get(currentWord) || 0) + 1);
  }
  const sortedEntries = [...frequencyMap].sort(
    (firstEntry, secondEntry) => secondEntry[1] - firstEntry[1]
  );
  return sortedEntries.slice(0, topCount);
}

const sampleText = "The cat sat on the mat. The cat, the dog and the mat!";

console.log("Test 1:", JSON.stringify(wordFrequencyTopN(sampleText, 3)));
console.log("Test 2:", JSON.stringify(wordFrequencyTopN("one two two three three three", 2)));
console.log("Test 3:", JSON.stringify(wordFrequencyTopN("Solo word only", 5)));

// ---- OUTPUT ----
// Test 1: [["the",5],["cat",2],["mat",2]]
// Test 2: [["three",3],["two",2]]
// Test 3: [["solo",1],["word",1],["only",1]]

// ---- ANSWER ----
// Lowercase, strip punctuation, count into a Map, sort entries by descending
// count and slice the first N pairs.
