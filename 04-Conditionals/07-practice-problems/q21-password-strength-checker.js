/* =============================================================
   04-Conditionals / 07-practice-problems / Q21
   ============================================================= */

// ---- QUESTION ----
// Write a password strength checker that scores a password on length, digits,
// uppercase letters and symbols, then labels it weak, medium or strong.

// ---- BEKKHA (Bangla) ----
// Prottek rule-er jonno ekta boolean banao, tarpor score gonona koro.
// Boolean gulo alada rakhle kon rule fail korlo seta bola jay.
// Score theke label ber korte if / else if chain lage.
// Regex diye check korchi: /[0-9]/ digit, /[A-Z]/ uppercase, symbol-er jonno set.

// ---- CODE ----
function checkPasswordStrength(passwordText) {
  const hasGoodLength = passwordText.length >= 8;
  const hasDigit = /[0-9]/.test(passwordText);
  const hasUppercase = /[A-Z]/.test(passwordText);
  const hasSymbol = /[!@#$%^&*()_+\-=]/.test(passwordText);

  let strengthScore = 0;
  if (hasGoodLength) strengthScore = strengthScore + 1;
  if (hasDigit) strengthScore = strengthScore + 1;
  if (hasUppercase) strengthScore = strengthScore + 1;
  if (hasSymbol) strengthScore = strengthScore + 1;

  let strengthLabel;
  if (strengthScore <= 1) {
    strengthLabel = "weak";
  } else if (strengthScore <= 3) {
    strengthLabel = "medium";
  } else {
    strengthLabel = "strong";
  }
  return { strengthScore: strengthScore, strengthLabel: strengthLabel, hasGoodLength: hasGoodLength, hasDigit: hasDigit, hasUppercase: hasUppercase, hasSymbol: hasSymbol };
}

const passwordsToTest = ["abc", "abcdefgh", "abcdefg1", "Abcdefg1", "Abcdef1@"];
for (const passwordText of passwordsToTest) {
  const result = checkPasswordStrength(passwordText);
  console.log(
    "password =", passwordText,
    "| length ok =", result.hasGoodLength,
    "| digit =", result.hasDigit,
    "| upper =", result.hasUppercase,
    "| symbol =", result.hasSymbol,
    "| score =", result.strengthScore,
    "->", result.strengthLabel
  );
}

// ---- OUTPUT ----
// password = abc | length ok = false | digit = false | upper = false | symbol = false | score = 0 -> weak
// password = abcdefgh | length ok = true | digit = false | upper = false | symbol = false | score = 1 -> weak
// password = abcdefg1 | length ok = true | digit = true | upper = false | symbol = false | score = 2 -> medium
// password = Abcdefg1 | length ok = true | digit = true | upper = true | symbol = false | score = 3 -> medium
// password = Abcdef1@ | length ok = true | digit = true | upper = true | symbol = true | score = 4 -> strong

// ---- UTTOR (short answer) ----
// Prottek rule-ke alada boolean banao, jodo kore score koro, score theke label dao.
// Ei bhabe kon rule fail korlo seta-o user-ke bola jay.
