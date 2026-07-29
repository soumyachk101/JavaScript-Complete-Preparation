/* =============================================================
   04-Conditionals / 05-switch-statement / Q26
   ============================================================= */

// ---- QUESTION ----
// Write a function that turns a day number (0 to 6) into the day name using a
// switch, and rejects invalid numbers.

// ---- BEKKHA (Bangla) ----
// JavaScript-er Date.getDay() 0 (Sunday) theke 6 (Saturday) porjonto dey.
// Sei number-er upor switch chaliye name ber kora khub common practice.
// Invalid number (jemon 9 ba 1.5) default case-e dhora porbe.
// Mone rekho: switch === use kore, tai "3" string diteo match hobe na.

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
// PLACEHOLDER

// ---- UTTOR (short answer) ----
// 0 theke 6 proti number-er ekta case, baki sob default -> invalid.
// String "3" match kore na, karon switch === diye compare kore.
