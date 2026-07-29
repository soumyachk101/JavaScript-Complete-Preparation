/* =============================================================
   04-Conditionals / 02-else-and-else-if / Q02
   ============================================================= */

// ---- QUESTION ----
// How do you use a simple `if / else` to show one message to a logged-in
// user and a different message to a guest?

// ---- EXPLANATION ----
// A login check is the classic if/else example. isLoggedIn is a boolean.
// If isLoggedIn is true, the if block runs; if false, the else block runs.
// Note: writing `if (isLoggedIn)` is enough, `if (isLoggedIn === true)` is extra.
// Because isLoggedIn is already a boolean, and a condition only wants a boolean.
// Checking with two different users makes the difference clear.

// ---- CODE ----
const userName = "Rahim";
const isLoggedIn = true;

if (isLoggedIn) {
  console.log("Welcome back, " + userName);
} else {
  console.log("Please log in first");
}

const guestName = "Guest";
const guestIsLoggedIn = false;

if (guestIsLoggedIn) {
  console.log("Welcome back, " + guestName);
} else {
  console.log("Please log in first, " + guestName);
}

console.log("Writing isLoggedIn === true isn't necessary:", isLoggedIn === true);

// ---- OUTPUT ----
// Welcome back, Rahim
// Please log in first, Guest
// Writing isLoggedIn === true isn't necessary: true

// ---- ANSWER ----
// if (isLoggedIn) shows the welcome message when true, and the else block's login message when false.
// A boolean variable doesn't need to be compared with `=== true`.
