/* =============================================================
   04-Conditionals / 07-practice-problems / Q07
   ============================================================= */

// ---- QUESTION ----
// Write a leap year checker that follows the full rule: divisible by 4, but not
// by 100, unless it is also divisible by 400.

// ---- BEKKHA (Bangla) ----
// Sudhu % 4 === 0 check korle 1900 bhul kore leap year hoye jay.
// Asol niyom: 400 diye bhag gele leap, na hole 100 diye gele leap noy,
// na hole 4 diye gele leap.
// Ek line-e: (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0.

// ---- CODE ----
function isLeapYear(yearNumber) {
  if (yearNumber % 400 === 0) {
    return true;
  }
  if (yearNumber % 100 === 0) {
    return false;
  }
  return yearNumber % 4 === 0;
}

function isLeapYearOneLine(yearNumber) {
  return (yearNumber % 4 === 0 && yearNumber % 100 !== 0) || yearNumber % 400 === 0;
}

const yearsToTest = [2000, 1900, 2024, 2023, 2100, 1600];
for (const yearNumber of yearsToTest) {
  const naiveAnswer = yearNumber % 4 === 0;
  console.log(
    "year =", yearNumber,
    "| naive (%4 only) =", naiveAnswer,
    "| correct =", isLeapYear(yearNumber),
    "| one line =", isLeapYearOneLine(yearNumber)
  );
}

// ---- OUTPUT ----
// year = 2000 | naive (%4 only) = true | correct = true | one line = true
// year = 1900 | naive (%4 only) = true | correct = false | one line = false
// year = 2024 | naive (%4 only) = true | correct = true | one line = true
// year = 2023 | naive (%4 only) = false | correct = false | one line = false
// year = 2100 | naive (%4 only) = true | correct = false | one line = false
// year = 1600 | naive (%4 only) = true | correct = true | one line = true

// ---- UTTOR (short answer) ----
// (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0.
// Sudhu %4 dekhle 1900 ar 2100 bhul kore leap year hoye jay.
