/* =============================================================
   01-Basics-Variables / 01-javascript-intro / Q07
   ============================================================= */

// ---- QUESTION ----
// How do console.table and console.group make a list of objects easier to read
// than plain console.log?

// ---- BEKKHA (Bangla) ----
// console.table object-er array-ke ekta sundor table-e dekhay, column soho --
// row bhore data dekhte onek soja hoy. console.group niche-r log gulo indent
// kore ekta group-e rakhe, ar groupEnd diye sesh korte hoy.
// groupEnd dite bhule gele porer sob log-o indent hoye thake -- ei bhul-ta common.

// ---- CODE ----
const studentMarks = [
  { studentName: "Soumya", subject: "Maths", marks: 91 },
  { studentName: "Riya", subject: "Physics", marks: 78 },
];

console.table(studentMarks);

console.group("Report summary");
console.log("Total students:", studentMarks.length);
console.log("Highest marks:", Math.max(studentMarks[0].marks, studentMarks[1].marks));
console.groupEnd();
console.log("back to normal indentation");

// ---- OUTPUT ----
// ┌─────────┬─────────────┬───────────┬───────┐
// │ (index) │ studentName │ subject   │ marks │
// ├─────────┼─────────────┼───────────┼───────┤
// │ 0       │ 'Soumya'    │ 'Maths'   │ 91    │
// │ 1       │ 'Riya'      │ 'Physics' │ 78    │
// └─────────┴─────────────┴───────────┴───────┘
// Report summary
//   Total students: 2
//   Highest marks: 91
// back to normal indentation

// ---- UTTOR (short answer) ----
// table array-of-objects ke table banay, group log gulo indent kore -- ar
// groupEnd dite bhulbe na.
