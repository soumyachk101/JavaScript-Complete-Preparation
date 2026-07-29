/* =============================================================
   05-Loops / 07-array-loop-methods / Q05
   ============================================================= */

// ---- QUESTION ----
// When should you pick map and when should you pick forEach?

// ---- BEKKHA (Bangla) ----
// Niyom simple: notun DATA chai -> map. Shudhu ACTION (print, save, DOM
// update) chai -> forEach. map use kore result feled dile seta waste,
// karon engine notun array banachhe kono karon chara. Ar forEach diye
// notun array banate hole tomake nijer hate push korte hoy — beshi code.

// ---- CODE ----
const studentList = [
  { studentName: "Rina", markObtained: 82 },
  { studentName: "Arif", markObtained: 55 },
];

// map: notun data chai
const nameList = studentList.map((currentStudent) => currentStudent.studentName);
console.log("map diye names:", nameList);

// forEach: shudhu action chai
studentList.forEach((currentStudent) => {
  console.log(currentStudent.studentName, "pelo", currentStudent.markObtained);
});

// forEach diye array banano — kaj kore, kintu beshi kaj
const manualNameList = [];
studentList.forEach((currentStudent) => manualNameList.push(currentStudent.studentName));
console.log("forEach + push diye:", manualNameList);

// ---- OUTPUT ----
// map diye names: [ 'Rina', 'Arif' ]
// Rina pelo 82
// Arif pelo 55
// forEach + push diye: [ 'Rina', 'Arif' ]

// ---- UTTOR (short answer) ----
// Notun array chaile map, shudhu side effect chaile forEach.
