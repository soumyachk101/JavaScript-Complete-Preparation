/* =============================================================
   04-Conditionals / 05-switch-statement / Q05
   ============================================================= */

// ---- QUESTION ----
// How can you use fallthrough on purpose to make several case values share the
// same block of code?

// ---- EXPLANATION ----
// Fallthrough isn't always a bug, it can be used intentionally too.
// Stacking case labels one after another with nothing between them makes them share the same code.
// These are called "grouped cases", and they save a lot of duplicate code.
// A break after only the last case in the group ends the group properly.

// ---- CODE ----
function checkDayType(dayName) {
  switch (dayName) {
    case "saturday":
    case "sunday":
      console.log(dayName, "-> weekend, day off");
      break;
    case "monday":
    case "tuesday":
    case "wednesday":
    case "thursday":
    case "friday":
      console.log(dayName, "-> weekday, work day");
      break;
    default:
      console.log(dayName, "-> not a valid day");
  }
}

checkDayType("sunday");
checkDayType("wednesday");
checkDayType("funday");

// ---- OUTPUT ----
// sunday -> weekend, day off
// wednesday -> weekday, work day
// funday -> not a valid day

// ---- ANSWER ----
// Writing empty case labels one after another makes them share the same block.
// This is intentional fallthrough, and it reduces duplicate code.
