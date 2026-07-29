/* =============================================================
   04-Conditionals / 05-switch-statement / Q26
   ============================================================= */

// ---- QUESTION ----
// Write a function that turns a day number (0 to 6) into the day name using a
// switch, and rejects invalid numbers.

// ---- EXPLANATION ----
// JavaScript's `Date.getDay()` gives 0 (Sunday) through 6 (Saturday).
// Running a switch on that number to get the name is a very common practice.
// An invalid number (like 9 or 1.5) falls into the default case.
// Remember: switch uses ===, so passing the string "3" won't match either.

// ---- CODE ----
function getDayName(dayNumber) {
  switch (dayNumber) {
    case 0:
      return "Sunday";
    case 1:
      return "Monday";
    case 2:
      return "Tuesday";
    case 3:
      return "Wednesday";
    case 4:
      return "Thursday";
    case 5:
      return "Friday";
    case 6:
      return "Saturday";
    default:
      return "invalid day number";
  }
}

for (let dayNumber = 0; dayNumber <= 6; dayNumber++) {
  console.log(dayNumber, "->", getDayName(dayNumber));
}
console.log(9, "->", getDayName(9));
console.log('"3" (string) ->', getDayName("3"));

// ---- OUTPUT ----
// 0 -> Sunday
// 1 -> Monday
// 2 -> Tuesday
// 3 -> Wednesday
// 4 -> Thursday
// 5 -> Friday
// 6 -> Saturday
// 9 -> invalid day number
// "3" (string) -> invalid day number

// ---- ANSWER ----
// Each number 0 through 6 has its own case, everything else falls to default -> invalid.
// The string "3" doesn't match, because switch compares using ===.
