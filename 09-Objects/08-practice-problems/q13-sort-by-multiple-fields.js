/* =============================================================
   09-Objects / 08-practice-problems / Q13
   ============================================================= */

// ---- QUESTION ----
// Write a comparator that sorts by department first and then by marks descending inside each department.

// ---- EXPLANATION ----
// A multi-field comparator compares the first field, and only when that result
// is 0 does it fall through to the next field.
// The trap is returning the first comparison unconditionally — the tie-breaker
// then never runs and the secondary order looks random.
// Flip the subtraction (second minus first) to sort a field descending.

// ---- CODE ----
const studentList = [
  { studentName: "Soumya", department: "CSE", marks: 88 },
  { studentName: "Rahul", department: "ECE", marks: 74 },
  { studentName: "Priya", department: "CSE", marks: 95 },
  { studentName: "Arjun", department: "ECE", marks: 91 },
];

const sortedStudents = [...studentList].sort((firstStudent, secondStudent) => {
  const departmentOrder = firstStudent.department.localeCompare(secondStudent.department);
  if (departmentOrder !== 0) return departmentOrder;
  return secondStudent.marks - firstStudent.marks;
});

for (const currentStudent of sortedStudents) {
  console.log(currentStudent.department, "-", currentStudent.studentName, "-", currentStudent.marks);
}
console.log("order =", sortedStudents.map((student) => student.studentName));

// ---- OUTPUT ----
// CSE - Priya - 95
// CSE - Soumya - 88
// ECE - Arjun - 91
// ECE - Rahul - 74
// order = [ 'Priya', 'Soumya', 'Arjun', 'Rahul' ]

// ---- ANSWER ----
// Compare the primary field, and only when it returns 0 fall through to the next field as the tie-breaker.
