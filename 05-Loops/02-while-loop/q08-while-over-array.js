/* =============================================================
   05-Loops / 02-while-loop / Q08
   ============================================================= */

// ---- QUESTION ----
// Loop over an array using while instead of for.

// ---- EXPLANATION ----
// The index variable must be created outside, and index++ must be done inside.
// The result is the same, but since for keeps everything in one line, it's
// generally preferred for arrays — fewer mistakes.

// ---- CODE ----
const cityList = ["Kolkata", "Delhi", "Mumbai"];
let index = 0;

while (index < cityList.length) {
  console.log(index, "->", cityList[index]);
  index++;
}

// ---- OUTPUT ----
// 0 -> Kolkata
// 1 -> Delhi
// 2 -> Mumbai

// ---- ANSWER ----
// let index = 0 outside, while (index < arr.length) { ...; index++ }.
