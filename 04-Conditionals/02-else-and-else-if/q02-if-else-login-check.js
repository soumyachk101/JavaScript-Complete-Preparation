/* =============================================================
   04-Conditionals / 02-else-and-else-if / Q02
   ============================================================= */

// ---- QUESTION ----
// How do you use a simple `if / else` to show one message to a logged-in
// user and a different message to a guest?

// ---- BEKKHA (Bangla) ----
// Login check holo classic if/else example. isLoggedIn ekta boolean.
// isLoggedIn true hole if block, false hole else block cholé.
// Khoyal rakho: `if (isLoggedIn)` likhlei hoy, `if (isLoggedIn === true)` extra.
// Karon isLoggedIn nijei ekta boolean, ar condition boolean-i chay.
// Duita alada user diye cheak korle difference-ta poriskar bojha jay.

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

console.log("isLoggedIn === true likha dorkar nei:", isLoggedIn === true);

// ---- OUTPUT ----
// Welcome back, Rahim
// Please log in first, Guest
// isLoggedIn === true likha dorkar nei: true

// ---- UTTOR (short answer) ----
// if (isLoggedIn) true hole welcome, false hole else block-er login message.
// Boolean variable-ke `=== true` diye compare kora dorkar nei.
