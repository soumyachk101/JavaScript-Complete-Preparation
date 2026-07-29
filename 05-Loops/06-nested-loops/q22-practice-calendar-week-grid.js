/* =============================================================
   05-Loops / 06-nested-loops / Q22  (PRACTICE)
   ============================================================= */

// ---- QUESTION ----
// Print a calendar-style grid for a 30 day month that starts on a Wednesday,
// with one line per week and the day numbers lined up in columns.

// ---- EXPLANATION ----
// A calendar is a grid, so the outer loop counts the weeks and the inner loop
// counts the seven weekday columns of that week.
// The day number for a cell is week number times seven plus the column, minus
// the starting offset, so the days before the first Wednesday come out too small.
// Any cell whose number falls outside 1 to 30 is padded with blanks instead of a
// number, and padStart(2) keeps every column two characters wide.
// Trimming the end of each built row removes the trailing blanks of the last week.

// ---- CODE ----
const dayNameList = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const totalDaysInMonth = 30;
const startingWeekdayOffset = 3;

console.log(dayNameList.join(" "));

for (let weekIndex = 0; weekIndex < 5; weekIndex++) {
  let weekRowText = "";

  for (let weekdayIndex = 0; weekdayIndex < 7; weekdayIndex++) {
    const dayNumber = weekIndex * 7 + weekdayIndex - startingWeekdayOffset + 1;

    if (dayNumber >= 1 && dayNumber <= totalDaysInMonth) {
      weekRowText += String(dayNumber).padStart(2, " ") + " ";
    } else {
      weekRowText += "   ";
    }
  }

  console.log(weekRowText.trimEnd());
}

// ---- OUTPUT ----
// Su Mo Tu We Th Fr Sa
//           1  2  3  4
//  5  6  7  8  9 10 11
// 12 13 14 15 16 17 18
// 19 20 21 22 23 24 25
// 26 27 28 29 30

// ---- ANSWER ----
// Loop the weeks on the outside and the seven weekdays on the inside, computing
// each day number from the week, the column, and the starting offset.
