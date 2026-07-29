/* =============================================================
   04-Conditionals / 07-practice-problems / Q10
   ============================================================= */

// ---- QUESTION ----
// Write a function that returns how many days a month has, taking the year into
// account so that February is correct in leap years.

// ---- EXPLANATION ----
// Many months have the same number of days, so we use grouped cases (intentional fallthrough).
// Writing `case 1: case 3: case 5: ...` together with one return is enough.
// February is separate, because it has 29 days in a leap year.
// Trap: the fallthrough here is intentional, not a mistake -- keep a comment about it.

// ---- CODE ----
function isLeapYear(yearNumber) {
  return (yearNumber % 4 === 0 && yearNumber % 100 !== 0) || yearNumber % 400 === 0;
}

function daysInMonth(monthNumber, yearNumber) {
  switch (monthNumber) {
    // intentional fallthrough: all these months have 31 days
    case 1:
    case 3:
    case 5:
    case 7:
    case 8:
    case 10:
    case 12:
      return 31;
    // intentional fallthrough: all these months have 30 days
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

// ---- ANSWER ----
// Group the months that give the same result together with a grouped case.
// February needs a leap year check.
