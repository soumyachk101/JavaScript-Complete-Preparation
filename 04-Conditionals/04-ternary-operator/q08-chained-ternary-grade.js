/* =============================================================
   04-Conditionals / 04-ternary-operator / Q08
   ============================================================= */

// ---- QUESTION ----
// How do you chain several ternary operators together to pick one value out of
// many categories, like a student grade?

// ---- BEKKHA (Bangla) ----
// Ekta ternary-r false branch-e arekta ternary boshiye chain banano jay.
// Eta if / else if / else chain-er expression version.
// Upor theke niche check hoy, prothom je condition true tar value pao.
// Trap: order thik na hole sob somoy prothom branch-tai match kore jabe.

// ---- CODE ----
function findGrade(marksObtained) {
  return marksObtained >= 90 ? "A"
       : marksObtained >= 80 ? "B"
       : marksObtained >= 70 ? "C"
       : marksObtained >= 60 ? "D"
       : "F";
}

const marksList = [95, 84, 72, 61, 40];
for (const marks of marksList) {
  console.log("marks =", marks, "-> grade =", findGrade(marks));
}

// ---- OUTPUT ----
// marks = 95 -> grade = A
// marks = 84 -> grade = B
// marks = 72 -> grade = C
// marks = 61 -> grade = D
// marks = 40 -> grade = F

// ---- UTTOR (short answer) ----
// False branch-e arekta ternary diye chain banao, if / else if-er motoi kaj kore.
// Order boro theke choto rakhte hobe.
