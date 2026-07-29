/* =============================================================
   06-Functions / 07-recursion / Q14
   ============================================================= */

// ---- QUESTION ----
// Check whether a word is a palindrome using recursion by comparing the outer characters.

// ---- BEKKHA (Bangla) ----
// Idea: prothom ar sesh character match korle vitorer choto ongsho check koro.
// Base case: length 0 ba 1 hole seta always palindrome, tai true return.
// Ekbar mismatch pele sathe sathe false return, ar vitore jaowar dorkar nei.
// WHY: proti call e dui pash theke ek character kome, tai n/2 step e sesh hoy.
// Common bug: case ar space normalize na kore compare kora -> "Race car" false dekhay.

// ---- CODE ----
function isPalindrome(inputText) {
  const cleanedText = inputText.toLowerCase().replace(/[^a-z0-9]/g, "");
  return checkOuterCharacters(cleanedText);
}

function checkOuterCharacters(cleanedText) {
  if (cleanedText.length <= 1) {
    return true;
  }
  if (cleanedText[0] !== cleanedText[cleanedText.length - 1]) {
    return false;
  }
  return checkOuterCharacters(cleanedText.slice(1, -1));
}

const phraseList = ["madam", "Race car", "recursion", "level", "Never odd or even"];
for (const phraseValue of phraseList) {
  console.log('isPalindrome("' + phraseValue + '") = ' + isPalindrome(phraseValue));
}

// ---- OUTPUT ----
// isPalindrome("madam") = true
// isPalindrome("Race car") = true
// isPalindrome("recursion") = false
// isPalindrome("level") = true
// isPalindrome("Never odd or even") = true

// ---- UTTOR (short answer) ----
// Bahirer dui character match korle vitorer ongsho recursively check koro.
// Age lowercase kore space/punctuation soriye nile phrase o thik kaj kore.
