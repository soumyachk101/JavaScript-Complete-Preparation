/* =============================================================
   07-Arrays / 06-sort-and-reverse / Q07
   ============================================================= */

// ---- QUESTION ----
// Build a comparator that logs every single comparison sort() asks it to make,
// and use that log to show exactly what negative, zero and positive do to a pair.

// ---- EXPLANATION ----
// sort() never sees your data directly - it only ever asks your comparator
// "for this one pair, which of the two should come first?".
// A negative answer means "keep firstValue before secondValue", positive means
// "swap them so secondValue comes first", and zero means "either order is fine".
// The engine decides which pairs to ask about; you never control that.
// V8 uses TimSort, so the number of questions grows as O(n log n), not n * n.
// Trap: a comparator with side effects (logging, counters, sorting again inside)
// still has to be consistent, otherwise the result is unspecified.

// ---- CODE ----
const heights = [170, 155, 182, 155, 168];

const comparisonLog = [];

function loggingComparator(firstHeight, secondHeight) {
  const verdict = firstHeight - secondHeight;
  let meaning = "equal, order kept";
  if (verdict < 0) {
    meaning = "negative, " + firstHeight + " stays first";
  } else if (verdict > 0) {
    meaning = "positive, " + secondHeight + " moves first";
  }
  comparisonLog.push("compare(" + firstHeight + ", " + secondHeight + ") = " + verdict + " -> " + meaning);
  return verdict;
}

console.log("Step 1 - original heights ->", heights);

const sortedHeights = [...heights].sort(loggingComparator);

console.log("Step 2 - total comparisons asked ->", comparisonLog.length);
comparisonLog.forEach(function (logLine, index) {
  console.log("Step 3." + (index + 1) + " - " + logLine);
});

console.log("Step 4 - sorted heights ->", sortedHeights);
console.log("Step 5 - one pair by hand, compare(155, 182) ->", 155 - 182);
console.log("Step 6 - one pair by hand, compare(182, 155) ->", 182 - 155);
console.log("Step 7 - one pair by hand, compare(155, 155) ->", 155 - 155);

// ---- OUTPUT ----
// Step 1 - original heights -> [ 170, 155, 182, 155, 168 ]
// Step 2 - total comparisons asked -> 7
// Step 3.1 - compare(155, 170) = -15 -> negative, 155 stays first
// Step 3.2 - compare(182, 155) = 27 -> positive, 155 moves first
// Step 3.3 - compare(182, 170) = 12 -> positive, 170 moves first
// Step 3.4 - compare(155, 170) = -15 -> negative, 155 stays first
// Step 3.5 - compare(155, 155) = 0 -> equal, order kept
// Step 3.6 - compare(168, 170) = -2 -> negative, 168 stays first
// Step 3.7 - compare(168, 155) = 13 -> positive, 155 moves first
// Step 4 - sorted heights -> [ 155, 155, 168, 170, 182 ]
// Step 5 - one pair by hand, compare(155, 182) -> -27
// Step 6 - one pair by hand, compare(182, 155) -> 27
// Step 7 - one pair by hand, compare(155, 155) -> 0

// ---- ANSWER ----
// The comparator is asked one pair at a time: negative keeps firstValue first,
// positive puts secondValue first, zero leaves the pair alone. V8 sorts in O(n log n).
