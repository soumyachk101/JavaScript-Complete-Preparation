/* =============================================================
   05-Loops / 02-while-loop / Q09
   ============================================================= */

// ---- QUESTION ----
// What is the `while (true)` pattern and when is it useful?

// ---- BEKKHA (Bangla) ----
// Jokhon thamar shorto loop-er MAJHKHANE bojha jay (shurute noy), tokhon
// while (true) likhe bhitore break dewa porishkar hoy.
// Bipod: break dite bhule gele infinite loop. Tai break-er line-ta age likho.

// ---- CODE ----
const passwordAttempts = ["1234", "abcd", "correct-password"];
let attemptIndex = 0;

while (true) {
  const currentAttempt = passwordAttempts[attemptIndex];
  console.log("cheshta:", currentAttempt);

  if (currentAttempt === "correct-password") {
    console.log("login safol!");
    break;
  }

  attemptIndex++;
  if (attemptIndex >= passwordAttempts.length) {
    console.log("sob cheshta sesh");
    break;
  }
}

// ---- OUTPUT ----
// cheshta: 1234
// cheshta: abcd
// cheshta: correct-password
// login safol!

// ---- UTTOR (short answer) ----
// Thamar shorto majhkhane thakle while (true) + break use koro.
