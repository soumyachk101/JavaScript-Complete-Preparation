/* =============================================================
   05-Loops / 05-for-of-for-in / Q06
   ============================================================= */

// ---- QUESTION ----
// What is the difference between Object.keys(), Object.values() and Object.entries()?

// ---- EXPLANATION ----
// keys()    -> an array of names only         ["math", "english"]
// values()  -> an array of values only        [90, 75]
// entries() -> an array of [name, value] pairs [["math", 90], ["english", 75]]
// All three return arrays — so map/filter/reduce all work on them.

// ---- CODE ----
const subjectMarks = { math: 90, english: 75, science: 82 };

console.log("keys   :", Object.keys(subjectMarks));
console.log("values :", Object.values(subjectMarks));
console.log("entries:", Object.entries(subjectMarks));

const totalMarks = Object.values(subjectMarks).reduce((sum, mark) => sum + mark, 0);
console.log("total marks:", totalMarks);
console.log("average:", (totalMarks / Object.keys(subjectMarks).length).toFixed(2));

// ---- OUTPUT ----
// keys   : [ 'math', 'english', 'science' ]
// values : [ 90, 75, 82 ]
// entries: [ [ 'math', 90 ], [ 'english', 75 ], [ 'science', 82 ] ]
// total marks: 247
// average: 82.33

// ---- ANSWER ----
// keys = names, values = values, entries = [name, value] pairs. All are arrays.
