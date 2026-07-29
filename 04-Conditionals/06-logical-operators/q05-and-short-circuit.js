/* =============================================================
   04-Conditionals / 06-logical-operators / Q05
   ============================================================= */

// ---- QUESTION ----
// What does it mean that `&&` short circuits, and how can you prove that the
// right hand side is never evaluated when the left hand side is falsy?

// ---- BEKKHA (Bangla) ----
// && bam pash age dekhe. Bam pash falsy hole dan pash chalano-i hoy na.
// Karon ekta false hole-i uttor pakka false, baki dekhar dorkar nei.
// Proof: dan pash-e ekta function rakho ja console.log kore.
// Function-er line na chapa mane sheta call-i hoy ni -> short circuit.

// ---- CODE ----
function checkStock(orderLabel) {
  console.log("  checkStock() cholchhe for", orderLabel);
  return true;
}

let isPaymentDone = false;
console.log("isPaymentDone =", isPaymentDone);
console.log("result =", isPaymentDone && checkStock("order-1"));
console.log("upore checkStock ekbar-o chole ni -> short circuit");

isPaymentDone = true;
console.log("isPaymentDone =", isPaymentDone);
console.log("result =", isPaymentDone && checkStock("order-2"));

// ---- OUTPUT ----
// TO_FILL

// ---- UTTOR (short answer) ----
// && er bam pash falsy hole dan pash evaluate-i hoy na, sathe sathe bam pash-er
// value return hoy.
