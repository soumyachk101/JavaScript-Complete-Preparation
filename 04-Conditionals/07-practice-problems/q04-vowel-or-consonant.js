/* =============================================================
   04-Conditionals / 07-practice-problems / Q04
   ============================================================= */

// ---- QUESTION ----
// Write a function that tells whether a single character is a vowel, a consonant
// or not a letter at all.

// ---- BEKKHA (Bangla) ----
// Age character-take lowercase kore nao, na hole "A" ar "a" alada hoye jabe.
// Tarpor dekho seta a, e, i, o, u er modhye ache kina.
// Letter kina bujhte regular expression /^[a-z]$/ use korte paro.
// Trap: digit ba symbol-o input hote pare, tai "not a letter" case rakho.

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

// ---- UTTOR (short answer) ----
// Lowercase kore "aeiou".includes(ch) check koro.
// Letter kina age check na korle digit ar symbol consonant hoye jabe.
