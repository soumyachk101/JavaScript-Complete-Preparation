/* =============================================================
   04-Conditionals / 02-else-and-else-if / Q09
   ============================================================= */

// ---- QUESTION ----
// How does a nested `if` inside an `else` block work, and how is it related
// to writing `else if`?

// ---- EXPLANATION ----
// `else if` isn't actually a new keyword. It's just an if nested inside an else.
// Written manually: `else { if (...) {...} else {...} }` -- does exactly the same thing.
// In the nested version, braces and indentation pile up, making it harder to read.
// So in JS we write `else if` to keep it flat - the behavior is identical.
// Below, both versions are run to show they produce the same output.

// ---- CODE ----
const accountBalance = 450;
console.log("accountBalance =", accountBalance);

console.log("--- Nested if inside else ---");
if (accountBalance >= 1000) {
  console.log("Premium account");
} else {
  if (accountBalance >= 500) {
    console.log("Standard account");
  } else {
    console.log("Basic account");
  }
}

console.log("--- Same logic with else if ---");
if (accountBalance >= 1000) {
  console.log("Premium account");
} else if (accountBalance >= 500) {
  console.log("Standard account");
} else {
  console.log("Basic account");
}

console.log("Both forms behave exactly the same");

// ---- OUTPUT ----
// accountBalance = 450
// --- Nested if inside else ---
// Basic account
// --- Same logic with else if ---
// Basic account
// Both forms behave exactly the same

// ---- ANSWER ----
// `else if` is a shortcut for a nested if inside else, the behavior is identical.
// Writing a flat `else if` reduces braces and makes the code much more readable.
