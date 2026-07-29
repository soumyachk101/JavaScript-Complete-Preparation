/* =============================================================
   06-Functions / 07-recursion / Q19
   ============================================================= */

// ---- QUESTION ----
// How do you generate every permutation of a string using recursion?

// ---- EXPLANATION ----
// Pick each character in turn as the first letter, then permute whatever is left over.
// So permutations("abc") = "a" + permutations("bc"), "b" + permutations("ac"), "c" + permutations("ab").
// The base case is a string of length 1 (or 0), which has exactly one arrangement: itself.
// WHY: this is the standard shape of backtracking - choose, recurse, then move on to the next choice.
// Common trap: the count is n factorial, so a 10 character word already means 3,628,800 results.

// ---- CODE ----
function permutationsOf(inputText) {
  if (inputText.length <= 1) {
    return [inputText];
  }

  const allPermutations = [];
  for (let pickedIndex = 0; pickedIndex < inputText.length; pickedIndex++) {
    const pickedCharacter = inputText[pickedIndex];
    const remainingText = inputText.slice(0, pickedIndex) + inputText.slice(pickedIndex + 1);

    for (const smallerPermutation of permutationsOf(remainingText)) {
      allPermutations.push(pickedCharacter + smallerPermutation);
    }
  }
  return allPermutations;
}

console.log("permutations of 'ab'  ->", permutationsOf("ab"));
console.log("permutations of 'abc' ->", permutationsOf("abc"));
console.log("count for 'abcd' ->", permutationsOf("abcd").length, "(4 factorial)");

// duplicate letters produce duplicate strings unless you filter them out
const withDuplicates = permutationsOf("aab");
console.log("raw permutations of 'aab' ->", withDuplicates);
console.log("unique ones ->", [...new Set(withDuplicates)]);

// ---- OUTPUT ----
// permutations of 'ab'  -> [ 'ab', 'ba' ]
// permutations of 'abc' -> [ 'abc', 'acb', 'bac', 'bca', 'cab', 'cba' ]
// count for 'abcd' -> 24 (4 factorial)
// raw permutations of 'aab' -> [ 'aab', 'aba', 'aab', 'aba', 'baa', 'baa' ]
// unique ones -> [ 'aab', 'aba', 'baa' ]

// ---- ANSWER ----
// Fix each character as the first letter, recurse on the rest, and join the results.
// The output size is n factorial, and repeated letters need a Set to de-duplicate.
