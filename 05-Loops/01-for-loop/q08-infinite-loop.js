/* =============================================================
   05-Loops / 01-for-loop / Q08
   ============================================================= */

// ---- QUESTION ----
// What are the common mistakes that create an infinite for loop?

// ---- BEKKHA (Bangla) ----
// Tinte common bhul:
//   1) update bhule jawa (counter kokhono bare na)
//   2) update ulto dike (i-- likhe felá jekhane i++ dorkar)
//   3) condition kokhono false hoy na (i != 5 kintu i 2 kore bare)
// Niche safety counter diye dekhano holo — na hole program atke jeto.

// ---- CODE ----
let safetyCounter = 0;

for (let value = 0; value !== 5; value += 2) {
  // value 0, 2, 4, 6, 8 ... kokhono thik 5 hobe na -> infinite
  safetyCounter++;
  if (safetyCounter > 5) {
    console.log("Infinite hoye jachhilo, break korlam. value =", value);
    break;
  }
}

// ---- OUTPUT ----
// Infinite hoye jachhilo, break korlam. value = 12

// ---- UTTOR (short answer) ----
// Update bhule gele, ulto dike gele, ba condition kokhono false na hole.
// Number-e < ba > use koro, !== noy.
