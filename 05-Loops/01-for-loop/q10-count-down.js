/* =============================================================
   05-Loops / 01-for-loop / Q10
   ============================================================= */

// ---- QUESTION ----
// Write a for loop that counts down from 10 to 1.

// ---- BEKKHA (Bangla) ----
// Ulto dike jete hole: init boro value, condition >= choto value, update --.
// Tinte jinis-i ulto korte hobe — sudhu ekta bodlale infinite loop hobe.

// ---- CODE ----
for (let countdown = 10; countdown >= 1; countdown--) {
  console.log("countdown:", countdown);
}

console.log("Liftoff!");

// ---- OUTPUT ----
// countdown: 10
// countdown: 9
// ... (eibhabe)
// countdown: 1
// Liftoff!

// ---- UTTOR (short answer) ----
// init = 10, condition = countdown >= 1, update = countdown--.
