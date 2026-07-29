/* =============================================================
   07-Arrays / 08-practice-problems / Q13
   ============================================================= */

// ---- QUESTION ----
// Find the element that appears most often in an array. What should happen when
// two elements are tied for the top spot?

// ---- EXPLANATION ----
// Two passes: first count every element into a Map, then scan the counts and keep
// the highest. A Map is better than a plain object here because it preserves any
// key type - the number 1 and the string "1" stay separate, and insertion order
// is guaranteed.
// About ties: the code below keeps the FIRST element that reached the winning
// count, because the comparison is strictly greater-than. That is a decision, not
// a law - if your problem needs every tied winner, collect all keys whose count
// equals the maximum, as the last step shows.
// Edge case: an empty array has no most frequent element, so return null.

// ---- CODE ----
function mostFrequent(itemList) {
  if (itemList.length === 0) {
    return null;
  }

  const counts = new Map();
  for (const currentItem of itemList) {
    counts.set(currentItem, (counts.get(currentItem) || 0) + 1);
  }

  let winner = null;
  let highestCount = 0;
  for (const [currentItem, currentCount] of counts) {
    if (currentCount > highestCount) {
      winner = currentItem;
      highestCount = currentCount;
    }
  }
  return { value: winner, count: highestCount };
}

const votes = ["red", "blue", "red", "green", "red", "blue"];
console.log("Step 1 - votes ->", votes);
console.log("Step 2 - most frequent ->", mostFrequent(votes));

const numbers = [4, 1, 4, 2, 2, 4];
console.log("Step 3 - numbers ->", numbers, "-> most frequent ->", mostFrequent(numbers));

const tied = ["a", "b", "a", "b"];
console.log("Step 4 - tied input ->", tied, "-> first to reach the top count wins ->", mostFrequent(tied));

console.log("Step 5 - all unique, first element wins ->", mostFrequent([7, 8, 9]));
console.log("Step 6 - single element ->", mostFrequent(["solo"]));
console.log("Step 7 - empty array ->", mostFrequent([]));

// When you want every tied winner instead of just one:
function allMostFrequent(itemList) {
  const counts = new Map();
  for (const currentItem of itemList) {
    counts.set(currentItem, (counts.get(currentItem) || 0) + 1);
  }
  const highestCount = Math.max(...counts.values(), 0);
  return [...counts.keys()].filter(function (currentKey) {
    return counts.get(currentKey) === highestCount;
  });
}
console.log("Step 8 - all winners on the tied input ->", allMostFrequent(tied));
console.log("Step 9 - all winners on the votes input ->", allMostFrequent(votes));

// ---- OUTPUT ----
// Step 1 - votes -> [ 'red', 'blue', 'red', 'green', 'red', 'blue' ]
// Step 2 - most frequent -> { value: 'red', count: 3 }
// Step 3 - numbers -> [ 4, 1, 4, 2, 2, 4 ] -> most frequent -> { value: 4, count: 3 }
// Step 4 - tied input -> [ 'a', 'b', 'a', 'b' ] -> first to reach the top count wins -> { value: 'a', count: 2 }
// Step 5 - all unique, first element wins -> { value: 7, count: 1 }
// Step 6 - single element -> { value: 'solo', count: 1 }
// Step 7 - empty array -> null
// Step 8 - all winners on the tied input -> [ 'a', 'b' ]
// Step 9 - all winners on the votes input -> [ 'red' ]

// ---- ANSWER ----
// Count into a Map, then scan for the highest count. A strict > comparison keeps
// the first element to reach the top count; collect all equal counts to report ties.
