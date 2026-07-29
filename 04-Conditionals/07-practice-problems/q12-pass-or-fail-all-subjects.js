/* =============================================================
   04-Conditionals / 07-practice-problems / Q12
   ============================================================= */

// ---- QUESTION ----
// A student passes only if the average is at least 40 AND no single subject is
// below 33. Write that check and report which rule failed.

// ---- BEKKHA (Bangla) ----
// Duita alada shorto ache, tai duitai check korte hobe.
// Average boro hoyeo ek subject-e kom pele fail -- eta common real rule.
// && diye jodo korle sudhu pass / fail pao, kintu karon jana jay na.
// Tai alada alada check kore reason toiri korlam, eta beshi useful.

// ---- CODE ----
function checkResult(subjectMarks) {
  let totalMarks = 0;
  let lowestMark = subjectMarks[0];
  for (const marks of subjectMarks) {
    totalMarks = totalMarks + marks;
    if (marks < lowestMark) {
      lowestMark = marks;
    }
  }
  const averageMarks = totalMarks / subjectMarks.length;

  const averageOk = averageMarks >= 40;
  const everySubjectOk = lowestMark >= 33;

  if (averageOk && everySubjectOk) {
    return "PASS (average " + averageMarks.toFixed(1) + ")";
  }
  if (!everySubjectOk) {
    return "FAIL (lowest subject " + lowestMark + " is below 33)";
  }
  return "FAIL (average " + averageMarks.toFixed(1) + " is below 40)";
}

const studentsMarks = [
  [80, 75, 60, 90],
  [90, 95, 30, 88],
  [35, 38, 40, 36],
  [33, 33, 33, 33],
];

for (const subjectMarks of studentsMarks) {
  console.log("marks =", subjectMarks, "->", checkResult(subjectMarks));
}

// ---- OUTPUT ----
// marks = [ 80, 75, 60, 90 ] -> PASS (average 76.3)
// marks = [ 90, 95, 30, 88 ] -> FAIL (lowest subject 30 is below 33)
// marks = [ 35, 38, 40, 36 ] -> FAIL (average 37.3 is below 40)
// marks = [ 33, 33, 33, 33 ] -> FAIL (average 33.0 is below 40)

// ---- UTTOR (short answer) ----
// Duita rule alada kore check koro, tahole fail-er karon-o bola jay.
// Sudhu && likhle pass / fail pao kintu reason harao.
