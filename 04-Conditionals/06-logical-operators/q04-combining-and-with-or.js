/* =============================================================
   04-Conditionals / 06-logical-operators / Q04
   ============================================================= */

// ---- QUESTION ----
// How do you combine `&&` and `||` inside a single condition, and why do
// parentheses change the meaning of that condition?

// ---- EXPLANATION ----
// A single condition can contain both && and ||.
// Parentheses show which part groups together first.
// `(A || B) && C` means: A or B, AND definitely C too.
// Without parentheses, JS combines them by its own precedence rule, which can change the result.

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
  console.log("You can rest today");
} else {
  console.log("Even with a day off, there's an urgent task left");
}

// ---- OUTPUT ----
// isWeekend = true | isHoliday = false | hasUrgentTask = true
// (isWeekend || isHoliday) && !hasUrgentTask = false
// isWeekend || (isHoliday && !hasUrgentTask) = true
// Even with a day off, there's an urgent task left

// ---- ANSWER ----
// && and || can be used together, but without parentheses the grouping (and
// thus the result) can change. Use parentheses to keep the meaning clear.
