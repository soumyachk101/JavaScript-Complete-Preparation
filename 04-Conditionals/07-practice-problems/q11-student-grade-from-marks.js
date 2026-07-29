/* =============================================================
   04-Conditionals / 07-practice-problems / Q11
   ============================================================= */

// ---- QUESTION ----
// Write a grade calculator that turns marks out of 100 into A, B, C, D or F, and
// rejects marks outside the valid range.

// ---- EXPLANATION ----
// Order matters most in a range check's chain.
// It has to go from largest to smallest, otherwise even 95 marks would become "D".
// Because `95 >= 60` is also true, and the first match wins in a chain.
// Validate first: marks below 0 or above 100 are invalid.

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

// Demonstrating the wrong order: smallest to largest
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

// ---- ANSWER ----
// A grade chain needs to be written from largest to smallest, otherwise everything becomes "D".
