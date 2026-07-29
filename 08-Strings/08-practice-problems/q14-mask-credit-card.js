/* =============================================================
   08-Strings / 08-practice-problems / Q14
   ============================================================= */

// ---- QUESTION ----
// Write a function that masks a credit card number so that only the last 4
// digits stay visible and every earlier digit becomes a "*".

// ---- EXPLANATION ----
// Use slice(-4) to get the last 4 digits, and build "*".repeat(length - 4)
// for the rest.
// If the card number is 4 characters or shorter, there's nothing to mask,
// so return it as-is.
// Trap: slice(4) and slice(-4) are different — slice(-4) counts from the end.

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
// Test 1: ************6467
// Test 2: *****6789
// Test 3 (short): 4467
// Test 4 (very short): 99

// ---- ANSWER ----
// Keep slice(-4), and fill the rest with "*".repeat(len - 4).
