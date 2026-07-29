/* =============================================================
   04-Conditionals / 07-practice-problems / Q04
   ============================================================= */

// ---- QUESTION ----
// Write a function that tells whether a single character is a vowel, a consonant
// or not a letter at all.

// ---- EXPLANATION ----
// First lowercase the character, otherwise "A" and "a" would be treated as different.
// Then check whether it's one of a, e, i, o, u.
// A regular expression like /^[a-z]$/ can be used to check if it's a letter at all.
// Trap: a digit or symbol could also be the input, so keep a "not a letter" case.

// ---- CODE ----
function classifyCharacter(inputCharacter) {
  const lowerCharacter = inputCharacter.toLowerCase();
  const isLetter = /^[a-z]$/.test(lowerCharacter);

  if (!isLetter) {
    return "not a letter";
  }
  if ("aeiou".includes(lowerCharacter)) {
    return "vowel";
  }
  return "consonant";
}

const charactersToTest = ["a", "E", "k", "Z", "7", "#"];
for (const inputCharacter of charactersToTest) {
  console.log("character =", inputCharacter, "->", classifyCharacter(inputCharacter));
}

// ---- OUTPUT ----
// character = a -> vowel
// character = E -> vowel
// character = k -> consonant
// character = Z -> consonant
// character = 7 -> not a letter
// character = # -> not a letter

// ---- ANSWER ----
// Lowercase it and check with "aeiou".includes(ch).
// Without checking if it's a letter first, digits and symbols would be treated as consonants.
