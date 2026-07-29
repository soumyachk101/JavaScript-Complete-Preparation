/* =============================================================
   09-Objects / 08-practice-problems / Q22
   ============================================================= */

// ---- QUESTION ----
// Write a function that turns a student's subject marks object into a report card with total, average, and grade.

// ---- EXPLANATION ----
// Object.values gives the marks array, so total and average come straight from
// reduce and length.
// The trap in the grade ladder is checking the loosest condition first — if
// `average >= 40` is tested before `>= 90`, everyone gets a D.
// Order the if/else chain from the highest boundary down.

// ---- CODE ----
function gradeFor(averageMarks) {
  if (averageMarks >= 90) return "A";
  if (averageMarks >= 75) return "B";
  if (averageMarks >= 60) return "C";
  if (averageMarks >= 40) return "D";
  return "F";
}

function buildReportCard(studentName, subjectMarks) {
  const marksList = Object.values(subjectMarks);
  const totalMarks = marksList.reduce((runningTotal, currentMark) => runningTotal + currentMark, 0);
  const averageMarks = Math.round((totalMarks / marksList.length) * 100) / 100;
  return { studentName, totalMarks, averageMarks, grade: gradeFor(averageMarks) };
}

const marksOfSoumya = { math: 92, physics: 78, chemistry: 85, english: 70 };
const reportCard = buildReportCard("Soumya", marksOfSoumya);

console.log("subjects =", Object.keys(marksOfSoumya));
console.log("marks =", Object.values(marksOfSoumya));
console.log("report card =", reportCard);
console.log("grade for 95 =", gradeFor(95), "| grade for 35 =", gradeFor(35));

// ---- OUTPUT ----
// subjects = [ 'math', 'physics', 'chemistry', 'english' ]
// marks = [ 92, 78, 85, 70 ]
// report card = {
//   studentName: 'Soumya',
//   totalMarks: 325,
//   averageMarks: 81.25,
//   grade: 'B'
// }
// grade for 95 = A | grade for 35 = F

// ---- ANSWER ----
// Use Object.values for the marks, reduce for the total, and order the grade checks from highest to lowest.
