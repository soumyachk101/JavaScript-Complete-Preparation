/* =============================================================
   04-Conditionals / 05-switch-statement / Q15
   ============================================================= */

// ---- QUESTION ----
// A normal switch cannot test ranges like "marks >= 80". How does the
// `switch (true)` trick let you handle range conditions?

// ---- EXPLANATION ----
// Writing `switch (true)` compares each case's condition result against true.
// So `case marksObtained >= 80:` -> if that condition is true, that case matches.
// This lets a switch be used for range checks like an if/else if chain.
// It checks from top to bottom, so the larger range must be written first.
// Careful: the case needs to be exactly true, so it needs a real boolean, not just a truthy value.

// ---- CODE ----
function findGrade(marksObtained) {
  switch (true) {
    case marksObtained >= 90:
      return "A";
    case marksObtained >= 80:
      return "B";
    case marksObtained >= 70:
      return "C";
    case marksObtained >= 60:
      return "D";
    default:
      return "F";
  }
}

const marksList = [96, 83, 74, 65, 30];
for (const marksObtained of marksList) {
  console.log("marks =", marksObtained, "-> grade =", findGrade(marksObtained));
}

// ---- OUTPUT ----
// marks = 96 -> grade = A
// marks = 83 -> grade = B
// marks = 74 -> grade = C
// marks = 65 -> grade = D
// marks = 30 -> grade = F

// ---- ANSWER ----
// switch (true) matches each case's boolean condition against true.
// This trick lets a switch perform range checks.
