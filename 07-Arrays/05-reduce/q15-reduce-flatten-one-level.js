/* =============================================================
   07-Arrays / 05-reduce / Q15
   ============================================================= */

// ---- QUESTION ----
// How can reduce() flatten a nested array by one level, and why is flat() better?

// ---- EXPLANATION ----
// Using [] as the accumulator, concatenating each inner array flattens it.
// But concat creates a NEW array every time - this is slow (O(n^2)) on large data.
// Using push(...currentGroup) instead is much faster, because it adds to the same array.
// In practice, just use flat() - it's built-in, clean, and optimized.

// ---- CODE ----
const classGroups = [["Riya", "Arnab"], ["Sneha"], ["Bikash", "Tapas"]];

const flatWithConcat = classGroups.reduce(function (collected, currentGroup) {
  return collected.concat(currentGroup);
}, []);

const flatWithPush = classGroups.reduce(function (collected, currentGroup) {
  collected.push(...currentGroup);
  return collected;
}, []);

console.log("using concat ->", flatWithConcat);
console.log("using push ->", flatWithPush);
console.log("using flat() ->", classGroups.flat());

// ---- OUTPUT ----
// using concat -> [ 'Riya', 'Arnab', 'Sneha', 'Bikash', 'Tapas' ]
// using push -> [ 'Riya', 'Arnab', 'Sneha', 'Bikash', 'Tapas' ]
// using flat() -> [ 'Riya', 'Arnab', 'Sneha', 'Bikash', 'Tapas' ]

// ---- ANSWER ----
// reduce + concat flattens but is slow; push with spread is faster, and flat() is best of all.
