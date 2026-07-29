/* =============================================================
   08-Strings / 04-transform-methods / Q22
   ============================================================= */

// ---- QUESTION ----
// How do you mask a card or account number so that only the last four
// characters stay visible?

// ---- EXPLANATION ----
// slice(-4) grabs the last four characters, and padStart() rebuilds the full
// original length using a mask character in front of them.
// Because padStart never truncates, the masked value keeps exactly the same
// width as the input, which keeps table columns aligned.
// Trap: if the value is four characters or shorter there is nothing left to
// hide, so guard that case instead of returning the raw secret.

// ---- CODE ----
function maskAllButLastFour(secretValue) {
  if (secretValue.length <= 4) {
    return "*".repeat(secretValue.length);
  }
  return secretValue.slice(-4).padStart(secretValue.length, "*");
}

console.log("card number  ->", maskAllButLastFour("4539112233445566"));
console.log("account id   ->", maskAllButLastFour("ACC-90210"));
console.log("short value  ->", maskAllButLastFour("1234"));
console.log("tiny value   ->", maskAllButLastFour("12"));

const cardNumber = "4539112233445566";
console.log("visible tail ->", cardNumber.slice(-4));
console.log("width kept   ->", maskAllButLastFour(cardNumber).length === cardNumber.length);

// ---- OUTPUT ----
// card number  -> ************5566
// account id   -> *****0210
// short value  -> ****
// tiny value   -> **
// visible tail -> 5566
// width kept   -> true

// ---- ANSWER ----
// slice(-4) keeps the tail and padStart() rebuilds the original width with
// mask characters; guard values that are too short to mask.
