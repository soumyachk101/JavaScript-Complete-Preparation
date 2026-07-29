/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q05
   ============================================================= */

// ---- QUESTION ----
// How do you extract just the names from an array of student objects?

// ---- EXPLANATION ----
// Extracting a single property from an array of objects is one of the most common tasks.
// Using map(), returning .name from each object gives you an array of strings.
// This pattern comes up constantly when handling API responses.
// Trap: a misspelled property name doesn't throw an error, it just gives undefined.

// ---- CODE ----
const studentList = [
  { name: "Riya", roll: 11, marks: 88 },
  { name: "Arnab", roll: 12, marks: 72 },
  { name: "Sneha", roll: 13, marks: 95 }
];

const studentNames = studentList.map(function (currentStudent) {
  return currentStudent.name;
});
const studentMarks = studentList.map(function (currentStudent) {
  return currentStudent.marks;
});
const wrongKeyResult = studentList.map(function (currentStudent) {
  return currentStudent.fullName;
});

console.log("studentNames ->", studentNames);
console.log("studentMarks ->", studentMarks);
console.log("with a wrong key ->", wrongKeyResult);

// ---- OUTPUT ----
// studentNames -> [ 'Riya', 'Arnab', 'Sneha' ]
// studentMarks -> [ 88, 72, 95 ]
// with a wrong key -> [ undefined, undefined, undefined ]

// ---- ANSWER ----
// map() can pull out one property from an array of objects to build a string/number array.
