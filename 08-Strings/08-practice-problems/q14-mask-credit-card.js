/* =============================================================
   08-Strings / 08-practice-problems / Q14
   ============================================================= */

// ---- QUESTION ----
// Write a function that masks a credit card number so that only the last 4
// digits stay visible and every earlier digit becomes a "*".

// ---- BEKKHA (Bangla) ----
// slice(-4) diye sesh char digit ber koro, ar baki ongsho-r jonno
// "*".repeat(length - 4) banao.
// Card number 4 ba tar cheye choto hole kichu mask korar dorkar nei,
// jemon ache temon return koro.
// Trap: slice(4) ar slice(-4) alada - slice(-4) sesh theke gone.

// ---- CODE ----
function maskCreditCard(cardNumber) {
  if (cardNumber.length <= 4) {
    return cardNumber;
  }
  const lastFourDigits = cardNumber.slice(-4);
  const maskedPart = "*".repeat(cardNumber.length - 4);
  return maskedPart + lastFourDigits;
}

console.log("Test 1:", maskCreditCard("4539148803436467"));
console.log("Test 2:", maskCreditCard("123456789"));
console.log("Test 3 (short):", maskCreditCard("4467"));
console.log("Test 4 (very short):", maskCreditCard("99"));

// ---- OUTPUT ----
// placeholder

// ---- UTTOR (short answer) ----
// slice(-4) rakho, baki jayga "*".repeat(len - 4) diye bhoro.
