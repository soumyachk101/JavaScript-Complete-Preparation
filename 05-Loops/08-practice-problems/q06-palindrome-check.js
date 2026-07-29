/* =============================================================
   05-Loops / 08-practice-problems / Q06
   ============================================================= */

// ---- QUESTION ----
// Check whether a word or sentence is a palindrome.

// ---- EXPLANATION ----
// A palindrome reads the same forward and backward. Trap: a real sentence
// has spaces, commas, and capital letters — so it must be cleaned first
// (lowercase + keep only letters/digits). Moving pointers from both ends,
// if they ever mismatch, return false immediately — no need to scan the
// whole string.

// ---- CODE ----
function isPalindrome(inputText) {
  const cleanedText = inputText.toLowerCase().replace(/[^a-z0-9]/g, "");
  let leftIndex = 0;
  let rightIndex = cleanedText.length - 1;
  while (leftIndex < rightIndex) {
    if (cleanedText[leftIndex] !== cleanedText[rightIndex]) return false;
    leftIndex++;
    rightIndex--;
  }
  return true;
}

console.log("madam ->", isPalindrome("madam"));
console.log("A man, a plan, a canal: Panama ->", isPalindrome("A man, a plan, a canal: Panama"));
console.log("hello ->", isPalindrome("hello"));

// ---- OUTPUT ----
// madam -> true
// A man, a plan, a canal: Panama -> true
// hello -> false

// ---- ANSWER ----
// Clean the text first (lowercase + letters only), then match pointers from both ends.
