/* =============================================================
   04-Conditionals / 04-ternary-operator / Q08
   ============================================================= */

// ---- QUESTION ----
// How do you chain several ternary operators together to pick one value out of
// many categories, like a student grade?

// ---- EXPLANATION ----
// A chain can be built by placing another ternary in the false branch of one.
// This is the expression version of an if / else if / else chain.
// It checks from top to bottom, and you get the value of the first true condition.
// Trap: if the order is wrong, the first branch always ends up matching.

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

// ---- ANSWER ----
// Build a chain by putting another ternary in the false branch, it works like if / else if.
// The order must go from largest to smallest.
