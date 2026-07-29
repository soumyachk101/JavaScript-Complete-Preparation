/* =============================================================
   05-Loops / 05-for-of-for-in / Q06
   ============================================================= */

// ---- QUESTION ----
// What is the difference between Object.keys(), Object.values() and Object.entries()?

// ---- BEKKHA (Bangla) ----
// keys()    -> sudhu naam-er array         ["math", "english"]
// values()  -> sudhu value-r array         [90, 75]
// entries() -> [naam, value] jorar array   [["math", 90], ["english", 75]]
// Tinte-i array dey — tai map/filter/reduce sob cholé.

// ---- CODE ----
const subjectMarks = { math: 90, english: 75, science: 82 };

console.log("keys   :", Object.keys(subjectMarks));
console.log("values :", Object.values(subjectMarks));
console.log("entries:", Object.entries(subjectMarks));

const totalMarks = Object.values(subjectMarks).reduce((sum, mark) => sum + mark, 0);
console.log("moot marks:", totalMarks);
console.log("average:", (totalMarks / Object.keys(subjectMarks).length).toFixed(2));

// ---- OUTPUT ----
// keys   : [ 'math', 'english', 'science' ]
// values : [ 90, 75, 82 ]
// entries: [ [ 'math', 90 ], [ 'english', 75 ], [ 'science', 82 ] ]
// moot marks: 247
// average: 82.33

// ---- UTTOR (short answer) ----
// keys = naam, values = value, entries = [naam, value] jora. Sob-i array.
