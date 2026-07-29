/* =============================================================
   05-Loops / 03-do-while-loop / Q04
   ============================================================= */

// ---- QUESTION ----
// Do `break` and `continue` work inside a do-while loop?

// ---- BEKKHA (Bangla) ----
// Ha, duitoi kaj kore.
// SAVDHAN: continue korle sathe sathe condition check-e chole jay — tai
// update line-ta continue-er AGE rakhte hobe, na hole infinite loop.

// ---- CODE ----
let numberToCheck = 0;

do {
  numberToCheck++;              // update — continue-er AGE

  if (numberToCheck % 2 === 0) {
    continue;                   // even hole skip
  }

  if (numberToCheck > 7) {
    console.log("7-er beshi hoye gelo, break");
    break;
  }

  console.log("bijor sonkhya:", numberToCheck);
} while (numberToCheck < 20);

// ---- OUTPUT ----
// bijor sonkhya: 1
// bijor sonkhya: 3
// bijor sonkhya: 5
// bijor sonkhya: 7
// 7-er beshi hoye gelo, break

// ---- UTTOR (short answer) ----
// Duitoi cholé. Kintu continue-er age update likhte hobe.
