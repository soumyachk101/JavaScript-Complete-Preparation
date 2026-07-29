/* =============================================================
   09-Objects / 08-practice-problems / Q23
   ============================================================= */

// ---- QUESTION ----
// Given a list of students with subject marks, find the class topper and the average per subject.

// ---- EXPLANATION ----
// Two passes are the clearest solution: one to compute each student's total,
// another to accumulate marks per subject key.
// The trap when accumulating per subject is starting from undefined, so seed
// each subject bucket with 0 before adding.
// Dividing by studentList.length at the end turns the sums into averages.

// ---- CODE ----
const studentList = [
  { studentName: "Soumya", marks: { math: 92, physics: 78 } },
  { studentName: "Rahul", marks: { math: 61, physics: 88 } },
  { studentName: "Priya", marks: { math: 99, physics: 70 } },
];

const totalsByStudent = studentList.map((currentStudent) => ({
  studentName: currentStudent.studentName,
  totalMarks: Object.values(currentStudent.marks).reduce((sum, mark) => sum + mark, 0),
}));

const topper = totalsByStudent.reduce((bestStudent, currentStudent) =>
  currentStudent.totalMarks > bestStudent.totalMarks ? currentStudent : bestStudent
);

const subjectSums = {};
for (const currentStudent of studentList) {
  for (const [subjectName, markValue] of Object.entries(currentStudent.marks)) {
    subjectSums[subjectName] = (subjectSums[subjectName] ?? 0) + markValue;
  }
}
const subjectAverages = Object.fromEntries(
  Object.entries(subjectSums).map(([subjectName, sumValue]) => [subjectName, sumValue / studentList.length])
);

console.log("totals =", totalsByStudent);
console.log("topper =", topper.studentName, "with", topper.totalMarks);
console.log("subject sums =", subjectSums);
console.log("subject averages =", subjectAverages);

// ---- OUTPUT ----
// totals = [
//   { studentName: 'Soumya', totalMarks: 170 },
//   { studentName: 'Rahul', totalMarks: 149 },
//   { studentName: 'Priya', totalMarks: 169 }
// ]
// topper = Soumya with 170
// subject sums = { math: 252, physics: 236 }
// subject averages = { math: 84, physics: 78.66666666666667 }

// ---- ANSWER ----
// Map each student to a total and reduce for the maximum; accumulate per-subject sums seeded at 0, then divide.
