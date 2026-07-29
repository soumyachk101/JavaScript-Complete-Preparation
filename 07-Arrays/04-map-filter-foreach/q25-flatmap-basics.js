/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q25
   ============================================================= */

// ---- QUESTION ----
// What does flatMap() do and how is it different from map().flat()?

// ---- EXPLANATION ----
// flatMap() first runs map(), then flattens the result by ONE level - all in a single pass.
// This is perfect when the callback produces more than one item per input item.
// It's equivalent to map().flat(1), but flatMap() traverses the array only once.
// Bonus trick: returning [] from the callback drops that item entirely (works like a filter).

// ---- CODE ----
const sentenceList = ["I eat rice", "you drink tea"];

const wordsWithFlatMap = sentenceList.flatMap(function (currentSentence) {
  return currentSentence.split(" ");
});
const wordsWithMapFlat = sentenceList.map(function (currentSentence) {
  return currentSentence.split(" ");
}).flat(1);

const numberList = [1, 2, 3, 4];
const onlyEvenDoubled = numberList.flatMap(function (currentNumber) {
  return currentNumber % 2 === 0 ? [currentNumber * 2] : [];
});

console.log("flatMap ->", wordsWithFlatMap);
console.log("map().flat(1) ->", wordsWithMapFlat);
console.log("returning [] acts like a filter ->", onlyEvenDoubled);

// ---- OUTPUT ----
// flatMap -> [ 'I', 'eat', 'rice', 'you', 'drink', 'tea' ]
// map().flat(1) -> [ 'I', 'eat', 'rice', 'you', 'drink', 'tea' ]
// returning [] acts like a filter -> [ 4, 8 ]

// ---- ANSWER ----
// flatMap() = map() + flat(1) in one pass; returning [] drops that item.
