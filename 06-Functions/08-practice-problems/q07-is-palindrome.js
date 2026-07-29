/* =============================================================
   06-Functions / 08-practice-problems / Q07
   ============================================================= */

// ---- QUESTION ----
// Write a function that checks whether a piece of text is a palindrome,
// ignoring spaces, punctuation and letter case.

// ---- EXPLANATION ----
// First clean the text: lowercase + remove everything except letters and
// digits with a regex. Then reverse it and compare with the original.
// Without cleaning, "A man, a plan, a canal: Panama" would come back false,
// because the comma and space end up in reversed positions.
// Common bug: `reverse()` doesn't exist on strings -- it's an Array method, so
// split -> reverse -> join must be used.

// ---- CODE ----
function isPalindrome(inputText) {
  const cleanedText = inputText.toLowerCase().replace(/[^a-z0-9]/g, "");
  const reversedText = cleanedText.split("").reverse().join("");

  console.log("cleaned:", cleanedText, "| reversed:", reversedText);
  return cleanedText === reversedText;
}

console.log("madam ->", isPalindrome("madam"));
console.log("A man, a plan, a canal: Panama ->", isPalindrome("A man, a plan, a canal: Panama"));
console.log("javascript ->", isPalindrome("javascript"));

// ---- OUTPUT ----
// cleaned: madam | reversed: madam
// madam -> true
// cleaned: amanaplanacanalpanama | reversed: amanaplanacanalpanama
// A man, a plan, a canal: Panama -> true
// cleaned: javascript | reversed: tpircsavaj
// javascript -> false

// ---- ANSWER ----
// Clean it up, split-reverse-join, then compare.
// Strings have no direct reverse(), arrays do.
