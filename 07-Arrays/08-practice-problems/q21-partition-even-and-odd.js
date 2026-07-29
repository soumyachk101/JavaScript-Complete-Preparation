/* =============================================================
   07-Arrays / 08-practice-problems / Q21
   ============================================================= */

// ---- QUESTION ----
// Split an array into evens and odds, returning both halves from a single pass
// over the data. Why not just call filter twice?

// ---- EXPLANATION ----
// Two filters read fine but walk the array twice and run the test twice per
// element. reduce with a two-bucket accumulator does the same work in one pass:
// each element is tested once and pushed into whichever bucket it belongs to.
// The general shape is called partition, and it works for any yes/no test, not
// just even and odd.
// Edge case for the test itself: number % 2 === 1 is WRONG for negatives, because
// -3 % 2 is -1 in JavaScript, not 1. Test for evenness with % 2 === 0 and treat
// everything else as odd, which is correct on both signs and on 0.

// ---- CODE ----
function partition(itemList, predicate) {
  return itemList.reduce(function (buckets, currentItem) {
    if (predicate(currentItem)) {
      buckets.matched.push(currentItem);
    } else {
      buckets.unmatched.push(currentItem);
    }
    return buckets;
  }, { matched: [], unmatched: [] });
}

function isEven(currentNumber) {
  return currentNumber % 2 === 0;
}

const numbers = [1, 2, 3, 4, 5, 6, 7];
console.log("Step 1 - numbers ->", numbers);

const split = partition(numbers, isEven);
console.log("Step 2 - evens ->", split.matched);
console.log("Step 3 - odds ->", split.unmatched);

// Destructuring the two halves out in one line:
const { matched: evens, unmatched: odds } = partition(numbers, isEven);
console.log("Step 4 - destructured evens and odds ->", evens, odds);

// The negative-number trap in the naive odd test:
console.log("Step 5 - -3 % 2 ->", -3 % 2);
console.log("Step 6 - -3 % 2 === 1 (wrong test) ->", -3 % 2 === 1);
console.log("Step 7 - !isEven(-3) (right test) ->", !isEven(-3));

const mixedSigns = [-4, -3, 0, 5, 8];
const signedSplit = partition(mixedSigns, isEven);
console.log("Step 8 - mixed signs, evens ->", signedSplit.matched, "odds ->", signedSplit.unmatched);

console.log("Step 9 - empty input ->", JSON.stringify(partition([], isEven)));
console.log("Step 10 - all one side ->", JSON.stringify(partition([2, 4, 6], isEven)));

// Same helper, completely different question:
const applicantList = [
  { name: "Riya", score: 82 },
  { name: "Arjun", score: 47 },
  { name: "Meera", score: 91 },
  { name: "Kabir", score: 33 }
];
const byPassMark = partition(applicantList, function (currentApplicant) {
  return currentApplicant.score >= 50;
});
console.log("Step 11 - passed ->", byPassMark.matched.map(function (currentApplicant) {
  return currentApplicant.name;
}));
console.log("Step 12 - failed ->", byPassMark.unmatched.map(function (currentApplicant) {
  return currentApplicant.name;
}));

// ---- OUTPUT ----
// Step 1 - numbers -> [
//   1, 2, 3, 4,
//   5, 6, 7
// ]
// Step 2 - evens -> [ 2, 4, 6 ]
// Step 3 - odds -> [ 1, 3, 5, 7 ]
// Step 4 - destructured evens and odds -> [ 2, 4, 6 ] [ 1, 3, 5, 7 ]
// Step 5 - -3 % 2 -> -1
// Step 6 - -3 % 2 === 1 (wrong test) -> false
// Step 7 - !isEven(-3) (right test) -> true
// Step 8 - mixed signs, evens -> [ -4, 0, 8 ] odds -> [ -3, 5 ]
// Step 9 - empty input -> {"matched":[],"unmatched":[]}
// Step 10 - all one side -> {"matched":[2,4,6],"unmatched":[]}
// Step 11 - passed -> [ 'Riya', 'Meera' ]
// Step 12 - failed -> [ 'Arjun', 'Kabir' ]

// ---- ANSWER ----
// reduce into { matched: [], unmatched: [] } to split in one pass, and test with
// n % 2 === 0 - the n % 2 === 1 test fails on negative numbers.
