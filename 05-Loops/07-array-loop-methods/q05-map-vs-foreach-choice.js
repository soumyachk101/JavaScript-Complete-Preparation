/* =============================================================
   05-Loops / 07-array-loop-methods / Q05
   ============================================================= */

// ---- QUESTION ----
// When should you pick map and when should you pick forEach?

// ---- EXPLANATION ----
// Simple rule: need NEW DATA -> map. Just need an ACTION (print, save, DOM
// update) -> forEach. Using map and discarding the result is wasteful,
// because the engine builds a new array for no reason. And building a new
// array with forEach requires manually pushing — more code.

// ---- CODE ----
const studentList = [
  { studentName: "Rina", markObtained: 82 },
  { studentName: "Arif", markObtained: 55 },
];

// map: we need new data
const nameList = studentList.map((currentStudent) => currentStudent.studentName);
console.log("names using map:", nameList);

// forEach: we just need an action
studentList.forEach((currentStudent) => {
  console.log(currentStudent.studentName, "scored", currentStudent.markObtained);
});

// building an array with forEach — works, but more effort
const manualNameList = [];
studentList.forEach((currentStudent) => manualNameList.push(currentStudent.studentName));
console.log("using forEach + push:", manualNameList);

// ---- OUTPUT ----
// names using map: [ 'Rina', 'Arif' ]
// Rina scored 82
// Arif scored 55
// using forEach + push: [ 'Rina', 'Arif' ]

// ---- ANSWER ----
// Use map when you need a new array, forEach when you only need a side effect.
