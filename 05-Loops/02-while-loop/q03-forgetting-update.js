/* =============================================================
   05-Loops / 02-while-loop / Q03
   ============================================================= */

// ---- QUESTION ----
// What happens if you forget the update statement inside a while loop?

// ---- BEKKHA (Bangla) ----
// Condition kokhono false hobe na — infinite loop. Browser-e tab freeze,
// Node-e process atke jabe (Ctrl+C lagbe).
// Niche icche kore bhul-ta dekhano holo, kintu safety counter diye bacha holo.

// ---- CODE ----
let counterValue = 0;
let safetyLimit = 0;

while (counterValue < 3) {
  safetyLimit++;
  if (safetyLimit > 5) {
    console.log("counterValue kokhono barlo na, tai break korlam");
    break;
  }
  // counterValue++;   <- eta bhule gele infinite loop
}

console.log("body chollo:", safetyLimit, "bar | counterValue:", counterValue);

// ---- OUTPUT ----
// counterValue kokhono barlo na, tai break korlam
// body chollo: 6 bar | counterValue: 0

// ---- UTTOR (short answer) ----
// Infinite loop hoy. while likhle sathe sathe update line-ta likhe felo.
