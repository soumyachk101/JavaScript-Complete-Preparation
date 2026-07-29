/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q05
   ============================================================= */

// ---- QUESTION ----
// How do you extract just the names from an array of student objects?

// ---- BEKKHA (Bangla) ----
// Object array theke ekta property tene ber korar sob-cheye common kaj.
// map() diye protita object theke .name return korlei string-er array pabo.
// API response handle korte gele ei pattern-ta bar bar lagbe.
// Trap: property name bhul likhle error hoy na, shudhu undefined ashe.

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
console.log("bhul key dile ->", wrongKeyResult);

// ---- OUTPUT ----
// studentNames -> [ 'Riya', 'Arnab', 'Sneha' ]
// studentMarks -> [ 88, 72, 95 ]
// bhul key dile -> [ undefined, undefined, undefined ]

// ---- UTTOR (short answer) ----
// map() diye object array theke ek-ta property tule string/number array banano jay.
