/* =============================================================
   04-Conditionals / 07-practice-problems / Q05
   ============================================================= */

// ---- QUESTION ----
// Write a function that returns a greeting based on the hour of the day in
// 24-hour format, and reject invalid hours.

// ---- BEKKHA (Bangla) ----
// Hour range gulo alada alada, tai if / else if chain lage.
// Chain-e order khub important: choto theke boro dike ba boro theke choto dike,
// kintu mishiye felle bhul answer ashbe.
// Age invalid hour (0 er niche ba 23 er upore) guard clause diye baad dao.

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

// ---- UTTOR (short answer) ----
// Range gulo choto theke boro kore if / else if chain-e sajao.
// Invalid input age guard clause diye baad dao.
