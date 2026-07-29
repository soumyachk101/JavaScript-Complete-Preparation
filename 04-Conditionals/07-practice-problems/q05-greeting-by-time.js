/* =============================================================
   04-Conditionals / 07-practice-problems / Q05
   ============================================================= */

// ---- QUESTION ----
// Write a function that returns a greeting based on the hour of the day in
// 24-hour format, and reject invalid hours.

// ---- EXPLANATION ----
// The hour ranges are all separate, so an if / else if chain is needed.
// Order matters a lot in the chain: going from small to large or large to small,
// but mixing it up gives wrong answers.
// Filter out invalid hours (below 0 or above 23) first with a guard clause.

// ---- CODE ----
function greetByHour(hourOfDay) {
  if (hourOfDay < 0 || hourOfDay > 23) {
    return "invalid hour";
  }
  if (hourOfDay < 12) {
    return "Good morning";
  } else if (hourOfDay < 17) {
    return "Good afternoon";
  } else if (hourOfDay < 21) {
    return "Good evening";
  } else {
    return "Good night";
  }
}

const hoursToTest = [6, 11, 13, 16, 18, 20, 22, 25];
for (const hourOfDay of hoursToTest) {
  console.log("hour =", hourOfDay, "->", greetByHour(hourOfDay));
}

// ---- OUTPUT ----
// hour = 6 -> Good morning
// hour = 11 -> Good morning
// hour = 13 -> Good afternoon
// hour = 16 -> Good afternoon
// hour = 18 -> Good evening
// hour = 20 -> Good evening
// hour = 22 -> Good night
// hour = 25 -> invalid hour

// ---- ANSWER ----
// Arrange the ranges from smallest to largest in an if / else if chain.
// Filter out invalid input first with a guard clause.
