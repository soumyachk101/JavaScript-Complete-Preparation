/* =============================================================
   04-Conditionals / 05-switch-statement / Q15
   ============================================================= */

// ---- QUESTION ----
// A normal switch cannot test ranges like "marks >= 80". How does the
// `switch (true)` trick let you handle range conditions?

// ---- BEKKHA (Bangla) ----
// switch (true) likhle protiti case-er condition-er result-er sathe true compare hoy.
// Mane case marksObtained >= 80: -> condition true hole sei case match kore.
// Ei bhabe switch ke if / else if chain-er moto range check-e use kora jay.
// Upor theke niche check hoy, tai boro range age likhte hobe.
// Sabdhan: case-e === true lagbe, tai truthy value noy, purely boolean chai.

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
// PLACEHOLDER

// ---- UTTOR (short answer) ----
// switch (true) korle prottek case-er boolean condition true-r sathe match hoy.
// Ei trick diye switch-e range check kora jay.
