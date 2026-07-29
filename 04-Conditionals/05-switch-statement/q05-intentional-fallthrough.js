/* =============================================================
   04-Conditionals / 05-switch-statement / Q05
   ============================================================= */

// ---- QUESTION ----
// How can you use fallthrough on purpose to make several case values share the
// same block of code?

// ---- BEKKHA (Bangla) ----
// Fallthrough sob somoy bug noy, ichchhe kore-o kaje lagano jay.
// Konokichhu na likhe case-gulo pashapashi stack korle sob ek code share kore.
// Egulo ke "grouped cases" bola hoy, onek duplicate code bachay.
// Sudhu sesh case-tar por break dile group-ta thik moto shesh hoy.

// ---- CODE ----
function checkDayType(dayName) {
  switch (dayName) {
    case "saturday":
    case "sunday":
      console.log(dayName, "-> weekend, chhuti");
      break;
    case "monday":
    case "tuesday":
    case "wednesday":
    case "thursday":
    case "friday":
      console.log(dayName, "-> weekday, kaj ache");
      break;
    default:
      console.log(dayName, "-> emon kono din nei");
  }
}

checkDayType("sunday");
checkDayType("wednesday");
checkDayType("funday");

// ---- OUTPUT ----
// PLACEHOLDER

// ---- UTTOR (short answer) ----
// Khali case label-gulo pashapashi likhle tara ek-i block share kore.
// Eta intentional fallthrough, duplicate code komay.
