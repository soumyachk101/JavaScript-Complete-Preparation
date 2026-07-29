/* =============================================================
   01-Basics-Variables / 01-javascript-intro / Q07
   ============================================================= */

// ---- QUESTION ----
// How do console.table and console.group make a list of objects easier to read
// than plain console.log?

// ---- EXPLANATION ----
// console.table shows an array of objects as a nice table, with columns --
// it's much easier to read row-by-row data. console.group indents the logs
// below it into a group, and groupEnd needs to be called to close it.
// Forgetting groupEnd means all following logs stay indented -- this is a
// common mistake.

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

// ---- ANSWER ----
// table turns an array of objects into a table, group indents the logs --
// and don't forget to call groupEnd.
