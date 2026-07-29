/* =============================================================
   08-Strings / 08-practice-problems / Q24
   ============================================================= */

// ---- QUESTION ----
// Write a function that counts how many times a substring appears in a string,
// both counting overlapping matches and skipping them.

// ---- EXPLANATION ----
// indexOf takes a second argument, the position to start searching from, so a
// while loop can walk match to match until indexOf returns -1.
// The step size is the whole difference between the two modes: jump forward by
// 1 to allow overlaps, or by the pattern length to skip past the match.
// "aaaa" contains "aa" three times when overlaps count, but only twice when
// they do not.
// Trap: forgetting to advance the start position at all gives an infinite loop,
// and an empty pattern matches everywhere, so guard against it up front.

// ---- CODE ----
function countSubstringOccurrences(inputText, pattern, allowOverlap) {
  if (pattern.length === 0) {
    return 0;
  }
  const stepSize = allowOverlap ? 1 : pattern.length;
  let occurrenceCount = 0;
  let searchStart = 0;

  while (true) {
    const foundIndex = inputText.indexOf(pattern, searchStart);
    if (foundIndex === -1) {
      break;
    }
    occurrenceCount += 1;
    searchStart = foundIndex + stepSize;
  }
  return occurrenceCount;
}

console.log("Test 1 (aaaa / aa, overlapping):", countSubstringOccurrences("aaaa", "aa", true));
console.log("Test 2 (aaaa / aa, non-overlapping):", countSubstringOccurrences("aaaa", "aa", false));
console.log("Test 3 (banana / na, overlapping):", countSubstringOccurrences("banana", "na", true));

// ---- OUTPUT ----
// Test 1 (aaaa / aa, overlapping): 3
// Test 2 (aaaa / aa, non-overlapping): 2
// Test 3 (banana / na, overlapping): 2

// ---- ANSWER ----
// Loop with indexOf(pattern, searchStart) and advance by 1 for overlapping counts
// or by pattern.length for non-overlapping ones.
