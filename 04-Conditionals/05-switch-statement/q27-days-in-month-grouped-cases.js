/* =============================================================
   04-Conditionals / 05-switch-statement / Q27
   ============================================================= */

// ---- QUESTION ----
// Write a function that returns the number of days in a month using grouped
// fallthrough cases, and handle February in a leap year.

// ---- BEKKHA (Bangla) ----
// 31 din-er mash gulo ek group, 30 din-er mash arek group -> grouped cases.
// February alada, karon leap year hole 29 din, na hole 28 din.
// Leap year rule: 4 diye bhag jay, kintu 100 diye gele 400 diyeo jete hobe.
// Grouped case ekhane onek duplicate code bachiye dey.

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
// PLACEHOLDER

// ---- UTTOR (short answer) ----
// 31 din-er mash ek group, 30 din-er mash arek group -> grouped fallthrough cases.
// February-r jonno leap year check kore 29 ba 28 dao.
