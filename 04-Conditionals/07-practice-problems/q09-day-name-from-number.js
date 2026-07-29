/* =============================================================
   04-Conditionals / 07-practice-problems / Q09
   ============================================================= */

// ---- QUESTION ----
// Write a function that converts a day number (1 to 7) into a day name using a
// switch statement, and also says whether it is a weekend.

// ---- BEKKHA (Bangla) ----
// switch strict equality (===) use kore, tai "1" string diye match hobe na.
// return use korle break lage na, karon return-ei function theke beriye jay.
// Weekend check-er jonno alada ekta condition rakhlam.
// Trap: range er baire number dile default case-ta lagbei.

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

// ---- UTTOR (short answer) ----
// switch === diye compare kore, tai string "1" number 1 er sathe match kore na.
// return thakle break lage na.
