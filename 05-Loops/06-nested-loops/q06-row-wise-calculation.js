/* =============================================================
   05-Loops / 06-nested-loops / Q06
   ============================================================= */

// ---- QUESTION ----
// Calculate each student's total and average from a 2D marks array.

// ---- BEKKHA (Bangla) ----
// Prottek row = ek jon student. Tai row-er sum ta INNER loop-e hobe, ar
// sei sum-er variable-ta OUTER loop-er bhitore reset korte hobe —
// na hole sob student-er marks eke opore joma hoye jabe.

// ---- CODE ----
const studentNames = ["Soumya", "Rahul"];
const marksMatrix = [
  [80, 90, 70],
  [60, 65, 75],
];

for (let studentIndex = 0; studentIndex < marksMatrix.length; studentIndex++) {
  let studentTotal = 0;               // prottek student-er jonno reset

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

// ---- UTTOR (short answer) ----
// Row-er accumulator outer loop-er bhitore reset koro, inner loop-e jog koro.
