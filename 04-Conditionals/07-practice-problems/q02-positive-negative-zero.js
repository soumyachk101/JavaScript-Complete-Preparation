/* =============================================================
   04-Conditionals / 07-practice-problems / Q02
   ============================================================= */

// ---- QUESTION ----
// Write a function that classifies a number as positive, negative or zero, and
// test it with several values.

// ---- BEKKHA (Bangla) ----
// Tinta possibility, tai if / else if / else chain lage.
// Prothome > 0 check koro, tarpor < 0, baki sob zero.
// Trap: sudhu if (n > 0) ar if (n < 0) likhle zero-r jonno kichu print hobe na.
// Sesh else-ta default hisebe kaj kore, tai kono case bad jay na.

// ---- CODE ----
function classifyNumber(inputNumber) {
  if (inputNumber > 0) {
    return "positive";
  } else if (inputNumber < 0) {
    return "negative";
  } else {
    return "zero";
  }
}

const numbersToTest = [25, -13, 0, 0.5, -0.5];
for (const inputNumber of numbersToTest) {
  console.log("number =", inputNumber, "->", classifyNumber(inputNumber));
}

// ---- OUTPUT ----
// number = 25 -> positive
// number = -13 -> negative
// number = 0 -> zero
// number = 0.5 -> positive
// number = -0.5 -> negative

// ---- UTTOR (short answer) ----
// if (n > 0) positive, else if (n < 0) negative, else zero.
// Sesh else na dile zero-r case miss hoye jay.
