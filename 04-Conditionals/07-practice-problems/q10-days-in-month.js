/* =============================================================
   04-Conditionals / 07-practice-problems / Q10
   ============================================================= */

// ---- QUESTION ----
// Write a function that returns how many days a month has, taking the year into
// account so that February is correct in leap years.

// ---- BEKKHA (Bangla) ----
// Onek month-er din ek-i, tai grouped case (intentional fallthrough) use korchi.
// case 1: case 3: case 5: ... ekshathe likhe ekta return diye dilei hoy.
// February alada, karon leap year hole 29 din.
// Trap: fallthrough ekhane icche kore kora, bhul kore noy -- comment likhe rakho.

// ---- CODE ----
function isLeapYear(yearNumber) {
  return (yearNumber % 4 === 0 && yearNumber % 100 !== 0) || yearNumber % 400 === 0;
}

function daysInMonth(monthNumber, yearNumber) {
  switch (monthNumber) {
    // intentional fallthrough: ei sob month-e 31 din
    case 1:
    case 3:
    case 5:
    case 7:
    case 8:
    case 10:
    case 12:
      return 31;
    // intentional fallthrough: ei sob month-e 30 din
    case 4:
    case 6:
    case 9:
    case 11:
      return 30;
    case 2:
      return isLeapYear(yearNumber) ? 29 : 28;
    default:
      return "invalid month";
  }
}

const testCases = [[1, 2023], [2, 2023], [2, 2024], [2, 1900], [4, 2023], [12, 2023], [13, 2023]];
for (const testCase of testCases) {
  console.log("month =", testCase[0], "year =", testCase[1], "-> days =", daysInMonth(testCase[0], testCase[1]));
}

// ---- OUTPUT ----
// month = 1 year = 2023 -> days = 31
// month = 2 year = 2023 -> days = 28
// month = 2 year = 2024 -> days = 29
// month = 2 year = 1900 -> days = 28
// month = 4 year = 2023 -> days = 30
// month = 12 year = 2023 -> days = 31
// month = 13 year = 2023 -> days = invalid month

// ---- UTTOR (short answer) ----
// Grouped case diye same result-er month gulo ek jaygay rakho.
// February-r jonno leap year check korte hobe.
