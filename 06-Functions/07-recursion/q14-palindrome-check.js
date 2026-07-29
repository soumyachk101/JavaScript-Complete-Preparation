/* =============================================================
   06-Functions / 07-recursion / Q14
   ============================================================= */

// ---- QUESTION ----
// Check whether a word is a palindrome using recursion by comparing the outer characters.

// ---- EXPLANATION ----
// Idea: if the first and last characters match, check the smaller inner part.
// Base case: length 0 or 1 is always a palindrome, so return true.
// As soon as a mismatch is found, return false immediately, no need to go further inside.
// WHY: each call shrinks by one character from both sides, so it finishes in n/2 steps.
// Common bug: comparing without normalizing case and spaces -> "Race car" shows false.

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

// ---- ANSWER ----
// If the outer two characters match, recursively check the inner part.
// Lowercasing and removing spaces/punctuation first makes phrases work correctly too.
