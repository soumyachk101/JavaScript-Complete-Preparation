/* =============================================================
   04-Conditionals / 05-switch-statement / Q01
   ============================================================= */

// ---- QUESTION ----
// What is a `switch` statement in JavaScript and what is its basic syntax?

// ---- EXPLANATION ----
// A switch is a conditional statement that matches a value against several cases.
// Syntax: `switch (value) { case option: ... break; }`
// JS compares the value with each case from top to bottom.
// Whichever case matches, code runs from there, and stops when it hits a break.
// When there are many fixed options, a switch reads easier than if/else if.

// ---- CODE ----
const dayNumber = 3;
console.log("dayNumber =", dayNumber);

switch (dayNumber) {
  case 1:
    console.log("case 1 matched -> Monday");
    break;
  case 2:
    console.log("case 2 matched -> Tuesday");
    break;
  case 3:
    console.log("case 3 matched -> Wednesday");
    break;
}

console.log("the switch block ended, the line after it runs");

// ---- OUTPUT ----
// dayNumber = 3
// case 3 matched -> Wednesday
// the switch block ended, the line after it runs

// ---- ANSWER ----
// switch (value) { case option: code; break; } -> matches value against the cases.
// On a match, code runs starting from that case.
