/* =============================================================
   04-Conditionals / 05-switch-statement / Q27
   ============================================================= */

// ---- QUESTION ----
// Write a function that returns the number of days in a month using grouped
// fallthrough cases, and handle February in a leap year.

// ---- EXPLANATION ----
// Months with 31 days form one group, months with 30 days form another -> grouped cases.
// February is separate, because it has 29 days in a leap year, 28 otherwise.
// Leap year rule: divisible by 4, but if divisible by 100 it must also be divisible by 400.
// Grouped cases save a lot of duplicate code here.

// ---- CODE ----
function isLeapYear(yearValue) {
  return (yearValue % 4 === 0 && yearValue % 100 !== 0) || yearValue % 400 === 0;
}

function getDaysInMonth(monthNumber, yearValue) {
  switch (monthNumber) {
    case 1:
    case 3:
    case 5:
    case 7:
    case 8:
    case 10:
    case 12:
      return 31;
    case 4:
    case 6:
    case 9:
    case 11:
      return 30;
    case 2:
      return isLeapYear(yearValue) ? 29 : 28;
    default:
      return "invalid month";
  }
}

console.log("2024 leap year?", isLeapYear(2024));
console.log("2023 leap year?", isLeapYear(2023));
console.log("1900 leap year?", isLeapYear(1900));
console.log("month 1 (Jan) ->", getDaysInMonth(1, 2023));
console.log("month 4 (Apr) ->", getDaysInMonth(4, 2023));
console.log("month 2 in 2023 ->", getDaysInMonth(2, 2023));
console.log("month 2 in 2024 ->", getDaysInMonth(2, 2024));
console.log("month 13 ->", getDaysInMonth(13, 2024));

// ---- OUTPUT ----
// 2024 leap year? true
// 2023 leap year? false
// 1900 leap year? false
// month 1 (Jan) -> 31
// month 4 (Apr) -> 30
// month 2 in 2023 -> 28
// month 2 in 2024 -> 29
// month 13 -> invalid month

// ---- ANSWER ----
// 31-day months form one group, 30-day months form another -> grouped fallthrough cases.
// For February, check the leap year and return 29 or 28.
