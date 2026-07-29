/* =============================================================
   04-Conditionals / 07-practice-problems / Q09
   ============================================================= */

// ---- QUESTION ----
// Write a function that converts a day number (1 to 7) into a day name using a
// switch statement, and also says whether it is a weekend.

// ---- EXPLANATION ----
// A switch uses strict equality (===), so the string "1" won't match.
// Using return means no break is needed, because return exits the function right away.
// A separate condition was kept for the weekend check.
// Trap: a number outside the range will definitely hit the default case.

// ---- CODE ----
function getDayName(dayNumber) {
  switch (dayNumber) {
    case 1: return "Monday";
    case 2: return "Tuesday";
    case 3: return "Wednesday";
    case 4: return "Thursday";
    case 5: return "Friday";
    case 6: return "Saturday";
    case 7: return "Sunday";
    default: return "invalid day number";
  }
}

const daysToTest = [1, 5, 6, 7, 9, "1"];
for (const dayNumber of daysToTest) {
  const dayName = getDayName(dayNumber);
  const isWeekend = dayNumber === 6 || dayNumber === 7;
  console.log("dayNumber =", dayNumber, "->", dayName, "| weekend =", isWeekend);
}

// ---- OUTPUT ----
// dayNumber = 1 -> Monday | weekend = false
// dayNumber = 5 -> Friday | weekend = false
// dayNumber = 6 -> Saturday | weekend = true
// dayNumber = 7 -> Sunday | weekend = true
// dayNumber = 9 -> invalid day number | weekend = false
// dayNumber = 1 -> invalid day number | weekend = false

// ---- ANSWER ----
// A switch compares with ===, so the string "1" doesn't match the number 1.
// With return, no break is needed.
