/* =============================================================
   04-Conditionals / 07-practice-problems / Q03
   ============================================================= */

// ---- QUESTION ----
// Write a function that finds the largest of three numbers using only
// conditionals, and confirm the result against Math.max.

// ---- BEKKHA (Bangla) ----
// Prothom number-ke "ekhon porjonto boro" dhore rakho.
// Tarpor baki gulo-r sathe compare kore boro pele update koro.
// Ei pattern-take "running maximum" bole, onek jaygay kaje lage.
// Trap: sob soman hole prothom-tai return hoy, seta thik.

// ---- CODE ----
function findLargestOfThree(firstNumber, secondNumber, thirdNumber) {
  let largestNumber = firstNumber;
  if (secondNumber > largestNumber) {
    largestNumber = secondNumber;
  }
  if (thirdNumber > largestNumber) {
    largestNumber = thirdNumber;
  }
  return largestNumber;
}

const testCases = [
  [10, 25, 7],
  [90, 12, 33],
  [4, 8, 99],
  [5, 5, 5],
  [-9, -2, -40],
];

for (const testCase of testCases) {
  const result = findLargestOfThree(testCase[0], testCase[1], testCase[2]);
  console.log("input =", testCase, "| largest =", result, "| Math.max says", Math.max(...testCase));
}

// ---- OUTPUT ----
// input = [ 10, 25, 7 ] | largest = 25 | Math.max says 25
// input = [ 90, 12, 33 ] | largest = 90 | Math.max says 90
// input = [ 4, 8, 99 ] | largest = 99 | Math.max says 99
// input = [ 5, 5, 5 ] | largest = 5 | Math.max says 5
// input = [ -9, -2, -40 ] | largest = -2 | Math.max says -2

// ---- UTTOR (short answer) ----
// Prothom-take largest dhoro, tarpor boro pele update koro.
// Ei running-maximum pattern kotota number holeo kaj kore.
