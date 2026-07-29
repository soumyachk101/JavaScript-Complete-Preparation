/* =============================================================
   07-Arrays / 08-practice-problems / Q10
   ============================================================= */

// ---- QUESTION ----
// Return the intersection of two arrays: every value that appears in both,
// listed once each, with no duplicates in the result.

// ---- EXPLANATION ----
// The direct version is firstList.filter(value => secondList.includes(value)),
// which reads well but has two problems: it repeats a value that appears twice in
// the first list, and includes() rescans the second list every time, making it O(n * m).
// Fix both at once: build a Set from the second list for O(1) lookups, filter the
// first list against it, then push the survivors through another Set to dedupe.
// Edge case: an empty input on either side must give [], which falls out naturally.
// Note that Set membership uses SameValueZero, so 1 and "1" stay different values.

// ---- CODE ----
function intersection(firstList, secondList) {
  const secondSet = new Set(secondList);
  const shared = firstList.filter(function (currentValue) {
    return secondSet.has(currentValue);
  });
  return [...new Set(shared)];
}

const listA = [1, 2, 3, 4, 5];
const listB = [4, 5, 6, 7];
console.log("Step 1 - listA ->", listA);
console.log("Step 2 - listB ->", listB);
console.log("Step 3 - intersection ->", intersection(listA, listB));

const withRepeats = [1, 2, 2, 3, 3, 3];
console.log("Step 4 - repeats on the left ->", withRepeats, "against [2, 3] ->", intersection(withRepeats, [2, 3]));

const fruitsA = ["apple", "mango", "banana"];
const fruitsB = ["banana", "grape", "apple"];
console.log("Step 5 - strings ->", intersection(fruitsA, fruitsB));

console.log("Step 6 - no overlap ->", intersection([1, 2], [3, 4]));
console.log("Step 7 - empty second array ->", intersection([1, 2], []));
console.log("Step 8 - both empty ->", intersection([], []));

// Types are not coerced - 1 and "1" are different members:
console.log("Step 9 - number 1 vs string '1' ->", intersection([1, 2], ["1", 2]));

// The mirror operation, difference, is the same idea with the test flipped:
function difference(firstList, secondList) {
  const secondSet = new Set(secondList);
  return [...new Set(firstList)].filter(function (currentValue) {
    return !secondSet.has(currentValue);
  });
}
console.log("Step 10 - difference listA minus listB ->", difference(listA, listB));

// ---- OUTPUT ----
// Step 1 - listA -> [ 1, 2, 3, 4, 5 ]
// Step 2 - listB -> [ 4, 5, 6, 7 ]
// Step 3 - intersection -> [ 4, 5 ]
// Step 4 - repeats on the left -> [ 1, 2, 2, 3, 3, 3 ] against [2, 3] -> [ 2, 3 ]
// Step 5 - strings -> [ 'apple', 'banana' ]
// Step 6 - no overlap -> []
// Step 7 - empty second array -> []
// Step 8 - both empty -> []
// Step 9 - number 1 vs string '1' -> [ 2 ]
// Step 10 - difference listA minus listB -> [ 1, 2, 3 ]

// ---- ANSWER ----
// Put the second array in a Set for fast lookups, filter the first against it,
// then wrap the result in another Set to remove duplicates.
