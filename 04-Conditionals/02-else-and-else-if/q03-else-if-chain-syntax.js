/* =============================================================
   04-Conditionals / 02-else-and-else-if / Q03
   ============================================================= */

// ---- QUESTION ----
// What is the exact syntax of an `if / else if / else` chain, and how many
// conditions can it check?

// ---- EXPLANATION ----
// Chain structure: `if (c1) {} else if (c2) {} else if (c3) {} else {}`.
// `else if` means an if nested inside else, JS lets you write it shorthand.
// You can add as many `else if`s as you like, but `else` comes only once, at the end.
// JS checks the conditions one by one from top to bottom.
// Whichever condition is true first, that block runs and the chain ends.

// ---- CODE ----
const temperature = 32;
console.log("temperature =", temperature);

if (temperature >= 40) {
  console.log("Very hot: heat warning");
} else if (temperature >= 30) {
  console.log("Hot: turn on the fan");
} else if (temperature >= 20) {
  console.log("Comfortable weather");
} else {
  console.log("Cold: wear a sweater");
}

console.log("How many conditions get checked in the chain: one by one from the top");

// ---- OUTPUT ----
// temperature = 32
// Hot: turn on the fan
// How many conditions get checked in the chain: one by one from the top

// ---- ANSWER ----
// if (c1) ... else if (c2) ... else { } -> as many else ifs as you like, one else at the end.
// JS checks from top to bottom, and the first true block runs.
