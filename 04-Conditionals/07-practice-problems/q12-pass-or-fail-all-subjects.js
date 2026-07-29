/* =============================================================
   04-Conditionals / 07-practice-problems / Q12
   ============================================================= */

// ---- QUESTION ----
// A student passes only if the average is at least 40 AND no single subject is
// below 33. Write that check and report which rule failed.

// ---- EXPLANATION ----
// There are two separate conditions here, so both need checking.
// Even with a good average, failing one subject means failing overall -- this is a common real rule.
// Combining with && only gives pass/fail, but not the reason.
// So checking them separately lets us build a reason too, which is more useful.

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

// ---- ANSWER ----
// Check the two rules separately, so the reason for failure can also be reported.
// Just writing && gives pass/fail but loses the reason.
