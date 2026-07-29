/* =============================================================
   04-Conditionals / 07-practice-problems / Q11
   ============================================================= */

// ---- QUESTION ----
// Write a grade calculator that turns marks out of 100 into A, B, C, D or F, and
// rejects marks outside the valid range.

// ---- BEKKHA (Bangla) ----
// Range check-er chain-e order sob theke important.
// Boro theke choto dike likhte hobe, na hole 95 marks-o "D" hoye jabe.
// Karon 95 >= 60 o true, ar chain-e prothom match-tai jite jay.
// Age validation koro: 0 er niche ba 100 er upore marks invalid.

// ---- CODE ----
function findGrade(marksObtained) {
  if (marksObtained < 0 || marksObtained > 100) {
    return "invalid marks";
  }
  if (marksObtained >= 90) return "A";
  if (marksObtained >= 80) return "B";
  if (marksObtained >= 70) return "C";
  if (marksObtained >= 60) return "D";
  return "F";
}

// Wrong order dekhabo: choto theke boro
function findGradeWrongOrder(marksObtained) {
  if (marksObtained >= 60) return "D";
  if (marksObtained >= 70) return "C";
  if (marksObtained >= 80) return "B";
  if (marksObtained >= 90) return "A";
  return "F";
}

const marksList = [95, 85, 75, 65, 30, 105];
for (const marksObtained of marksList) {
  console.log("marks =", marksObtained, "| correct =", findGrade(marksObtained), "| wrong order =", findGradeWrongOrder(marksObtained));
}

// ---- OUTPUT ----
// marks = 95 | correct = A | wrong order = D
// marks = 85 | correct = B | wrong order = D
// marks = 75 | correct = C | wrong order = D
// marks = 65 | correct = D | wrong order = D
// marks = 30 | correct = F | wrong order = F
// marks = 105 | correct = invalid marks | wrong order = D

// ---- UTTOR (short answer) ----
// Grade chain boro theke choto order-e likhte hobe, na hole sob "D" hoye jabe.
