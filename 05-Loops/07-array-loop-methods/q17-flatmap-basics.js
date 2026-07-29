/* =============================================================
   05-Loops / 07-array-loop-methods / Q17
   ============================================================= */

// ---- QUESTION ----
// What does flatMap do that map alone cannot?

// ---- BEKKHA (Bangla) ----
// flatMap = map + flat(1) ek shathe. Jokhon callback protita element-er
// bodole EKTA ARRAY return kore, tokhon map dile array-of-array pao;
// flatMap seta ek stor khule dey. Chalak trick: khali array [] return
// korle sei element BAD hoye jay — mane flatMap diye map ar filter ek
// sathe kora jay. Mone rekho eta shudhu 1 stor khole.

// ---- CODE ----
const sentenceList = ["hello world", "good morning"];

console.log("map diye:", sentenceList.map((currentSentence) => currentSentence.split(" ")));
console.log("flatMap diye:", sentenceList.flatMap((currentSentence) => currentSentence.split(" ")));

// Map + filter ek shathe
const numberList = [1, 2, 3, 4];
const doubledEvenList = numberList.flatMap((currentNumber) =>
  currentNumber % 2 === 0 ? [currentNumber * 2] : []
);
console.log("Even gulo double kore:", doubledEvenList);

// ---- OUTPUT ----
// map diye: [ [ 'hello', 'world' ], [ 'good', 'morning' ] ]
// flatMap diye: [ 'hello', 'world', 'good', 'morning' ]
// Even gulo double kore: [ 4, 8 ]

// ---- UTTOR (short answer) ----
// flatMap = map + flat(1); [] return korle element bad jay, tai filter-o hoy.
