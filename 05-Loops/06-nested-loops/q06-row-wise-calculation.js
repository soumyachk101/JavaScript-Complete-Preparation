/* =============================================================
   05-Loops / 06-nested-loops / Q06
   ============================================================= */

// ---- QUESTION ----
// Calculate each student's total and average from a 2D marks array.

// ---- EXPLANATION ----
// Each row = one student. So the row sum happens in the INNER loop, and
// that sum variable must be reset INSIDE the OUTER loop — otherwise every
// student's marks would pile up on top of each other.

// ---- CODE ----
const studentNames = ["Soumya", "Rahul"];
const marksMatrix = [
  [80, 90, 70],
  [60, 65, 75],
];

for (let studentIndex = 0; studentIndex < marksMatrix.length; studentIndex++) {
  let studentTotal = 0;               // reset for each student

  for (const currentMark of marksMatrix[studentIndex]) {
    studentTotal += currentMark;
  }

  const subjectCount = marksMatrix[studentIndex].length;
  console.log(
    studentNames[studentIndex],
    "-> total:", studentTotal,
    "| average:", (studentTotal / subjectCount).toFixed(2)
  );
}

// ---- OUTPUT ----
// Soumya -> total: 240 | average: 80.00
// Rahul -> total: 200 | average: 66.67

// ---- ANSWER ----
// Reset the row accumulator inside the outer loop, add to it in the inner loop.
