/* =============================================================
   05-Loops / 03-do-while-loop / Q12
   ============================================================= */

// ---- QUESTION ----
// How do you generate a sequence and stop as soon as a threshold is crossed?

// ---- EXPLANATION ----
// When the number of steps is unknown but the stopping value is known, a
// do-while reads very naturally: produce the next value, then ask whether the
// threshold has been passed yet.
// The first value must be produced before any comparison is possible, which is
// the reason a do-while beats a while here.
// Real-world use: compound interest until a savings goal is reached, or
// doubling a retry delay until it passes a ceiling.

// ---- CODE ----
const savingsThreshold = 1500;
const yearlyInterestRate = 0.12;

let currentSavings = 1000;
let yearNumber = 0;

do {
  yearNumber++;
  currentSavings = currentSavings + currentSavings * yearlyInterestRate;
  console.log("year", yearNumber, "savings:", currentSavings.toFixed(2));
} while (currentSavings < savingsThreshold);

console.log("threshold", savingsThreshold, "crossed in year", yearNumber);

// ---- OUTPUT ----
// year 1 savings: 1120.00
// year 2 savings: 1254.40
// year 3 savings: 1404.93
// year 4 savings: 1573.52
// threshold 1500 crossed in year 4

// ---- ANSWER ----
// Produce the next value inside the do block and loop while the value is still
// below the threshold; the loop ends on the first value that crosses it.
