/* =============================================================
   05-Loops / 05-for-of-for-in / Q05
   ============================================================= */

// ---- QUESTION ----
// What is the modern way to loop over an object's keys AND values together?

// ---- EXPLANATION ----
// Object.entries(obj) gives an array of [key, value] pairs.
// Combined with destructuring [key, value], you get both at once.
// This is better than for...in: inherited properties aren't included, and
// you get the value directly.

// ---- CODE ----
const subjectMarks = { math: 90, english: 75, science: 82 };

console.log("what entries looks like:", Object.entries(subjectMarks));

for (const [subjectName, obtainedMark] of Object.entries(subjectMarks)) {
  const status = obtainedMark >= 80 ? "good" : "needs more effort";
  console.log(subjectName, "->", obtainedMark, "|", status);
}

// ---- OUTPUT ----
// what entries looks like: [ [ 'math', 90 ], [ 'english', 75 ], [ 'science', 82 ] ]
// math -> 90 | good
// english -> 75 | needs more effort
// science -> 82 | good

// ---- ANSWER ----
// for (const [key, value] of Object.entries(obj))
