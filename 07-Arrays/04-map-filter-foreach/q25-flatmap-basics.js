/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q25
   ============================================================= */

// ---- QUESTION ----
// What does flatMap() do and how is it different from map().flat()?

// ---- BEKKHA (Bangla) ----
// flatMap() age map() chalay, tarpor result-ke EK level flat kore - ek chaale.
// Jokhon callback protita item theke ek-adhik item banay, tokhon eta perfect.
// map().flat(1) er soman, kintu flatMap() ek-bar-i array traverse kore.
// Bonus trick: callback theke [] return korle sei item bad-i chole jay (filter-er moto).

// ---- CODE ----
const sentenceList = ["ami bhat khai", "tumi cha khao"];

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
console.log("[] return kore filter-er kaj ->", onlyEvenDoubled);

// ---- OUTPUT ----
// flatMap -> [ 'ami', 'bhat', 'khai', 'tumi', 'cha', 'khao' ]
// map().flat(1) -> [ 'ami', 'bhat', 'khai', 'tumi', 'cha', 'khao' ]
// [] return kore filter-er kaj -> [ 4, 8 ]

// ---- UTTOR (short answer) ----
// flatMap() = map() + flat(1) ek chaale; [] return korle item bad jay.
