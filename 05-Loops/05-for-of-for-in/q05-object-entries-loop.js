/* =============================================================
   05-Loops / 05-for-of-for-in / Q05
   ============================================================= */

// ---- QUESTION ----
// What is the modern way to loop over an object's keys AND values together?

// ---- BEKKHA (Bangla) ----
// Object.entries(obj) — [key, value] jorar array dey.
// Sathe destructuring [key, value] likhle duitoi ek sathe pawa jay.
// Eta for...in-er cheye bhalo: inherited property ashe na, ar value-o
// hate-hate pawa jay.

// ---- CODE ----
const subjectMarks = { math: 90, english: 75, science: 82 };

console.log("entries dekhte kemon:", Object.entries(subjectMarks));

for (const [subjectName, obtainedMark] of Object.entries(subjectMarks)) {
  const status = obtainedMark >= 80 ? "bhalo" : "aro cheshta koro";
  console.log(subjectName, "->", obtainedMark, "|", status);
}

// ---- OUTPUT ----
// entries dekhte kemon: [ [ 'math', 90 ], [ 'english', 75 ], [ 'science', 82 ] ]
// math -> 90 | bhalo
// english -> 75 | aro cheshta koro
// science -> 82 | bhalo

// ---- UTTOR (short answer) ----
// for (const [key, value] of Object.entries(obj))
