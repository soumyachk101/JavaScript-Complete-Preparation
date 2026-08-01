/* =============================================================
   12-ES6-Features / 08-modern-syntax-round-up / Q21
   ============================================================= */

// ---- QUESTION ----
// How do you sort, reverse, or replace an item in an array WITHOUT mutating
// the original array, using the newer non-mutating array methods?

// ---- EXPLANATION ----
// `sort()`, `reverse()`, and index assignment (`array[i] = x`) all mutate
// the array in place, which can cause subtle bugs when other code still
// holds a reference to the "original" array. `toSorted()`, `toReversed()`,
// and `with(index, value)` are their non-mutating counterparts: each
// returns a brand-new array and leaves the original completely untouched.
// Since these are newer additions, a defensive feature-check
// (`typeof array.toSorted === "function"`) lets code fall back gracefully
// on older runtimes.

// ---- CODE ----
const originalNumbers = [3, 1, 4, 1, 5];

if (typeof originalNumbers.toSorted === "function") {
  console.log("toSorted/toReversed/with are natively available");

  const sortedCopy = originalNumbers.toSorted();
  console.log("toSorted() result ->", sortedCopy);
  console.log("original unchanged ->", originalNumbers);

  const reversedCopy = originalNumbers.toReversed();
  console.log("toReversed() result ->", reversedCopy);
  console.log("original still unchanged ->", originalNumbers);

  const withReplacedItem = originalNumbers.with(1, 99);
  console.log("with(1, 99) result ->", withReplacedItem);
  console.log("original still unchanged ->", originalNumbers);
} else {
  console.log("toSorted/toReversed/with not available on this runtime, falling back");
  const sortedCopy = [...originalNumbers].sort();
  const reversedCopy = [...originalNumbers].reverse();
  const withReplacedItem = originalNumbers.map((value, index) =>
    index === 1 ? 99 : value
  );
  console.log("fallback sortedCopy ->", sortedCopy);
  console.log("fallback reversedCopy ->", reversedCopy);
  console.log("fallback withReplacedItem ->", withReplacedItem);
  console.log("original unchanged ->", originalNumbers);
}

// ---- OUTPUT ----
// toSorted/toReversed/with are natively available
// toSorted() result -> [ 1, 1, 3, 4, 5 ]
// original unchanged -> [ 3, 1, 4, 1, 5 ]
// toReversed() result -> [ 5, 1, 4, 1, 3 ]
// original still unchanged -> [ 3, 1, 4, 1, 5 ]
// with(1, 99) result -> [ 3, 99, 4, 1, 5 ]
// original still unchanged -> [ 3, 1, 4, 1, 5 ]

// ---- ANSWER ----
// `toSorted()`, `toReversed()`, and `with()` return new arrays instead of
// mutating, guarded here with a feature check for portability to older runtimes.
