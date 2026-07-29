/* =============================================================
   04-Conditionals / 06-logical-operators / Q04
   ============================================================= */

// ---- QUESTION ----
// How do you combine `&&` and `||` inside a single condition, and why do
// parentheses change the meaning of that condition?

// ---- BEKKHA (Bangla) ----
// Ek condition-e && ar || dutoi thakte pare.
// Bracket diye bujhiye dao kon ongsho age mishbe.
// (A || B) && C mane: A othoba B, ar shonge obossoi C.
// Bracket na dile JS nijer precedence niyome mishay, result bodle jete pare.

// ---- CODE ----
const isWeekend = true;
const isHoliday = false;
const hasUrgentTask = true;

console.log("isWeekend =", isWeekend, "| isHoliday =", isHoliday, "| hasUrgentTask =", hasUrgentTask);

const canRest = (isWeekend || isHoliday) && !hasUrgentTask;
console.log("(isWeekend || isHoliday) && !hasUrgentTask =", canRest);

const withoutBrackets = isWeekend || (isHoliday && !hasUrgentTask);
console.log("isWeekend || (isHoliday && !hasUrgentTask) =", withoutBrackets);

if (canRest) {
  console.log("Aaj bishram nite paro");
} else {
  console.log("Chhuti thakleo urgent task baki ache");
}

// ---- OUTPUT ----
// TO_FILL

// ---- UTTOR (short answer) ----
// && ar || ek shathe use kora jay, kintu bracket na dile grouping bodle giye
// result-o bodle jay. Bracket diye mane porishkar rakho.
