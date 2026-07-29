/* =============================================================
   05-Loops / 01-for-loop / Q10
   ============================================================= */

// ---- QUESTION ----
// Write a for loop that counts down from 10 to 1.

// ---- EXPLANATION ----
// To go in reverse: init with a larger value, condition uses >= with the
// smaller value, and the update uses --. All three parts must be reversed —
// changing only one would cause an infinite loop.

// ---- CODE ----
for (let countdown = 10; countdown >= 1; countdown--) {
  console.log("countdown:", countdown);
}

console.log("Liftoff!");

// ---- OUTPUT ----
// countdown: 10
// countdown: 9
// ... (and so on)
// countdown: 1
// Liftoff!

// ---- ANSWER ----
// init = 10, condition = countdown >= 1, update = countdown--.
