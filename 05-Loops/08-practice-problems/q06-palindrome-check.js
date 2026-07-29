/* =============================================================
   05-Loops / 08-practice-problems / Q06
   ============================================================= */

// ---- QUESTION ----
// Check whether a word or sentence is a palindrome.

// ---- BEKKHA (Bangla) ----
// Palindrome mane samne theke ar pichon theke ek-i. Trap: real sentence-e
// space, comma ar capital letter thake — tai age clean korte hobe
// (lowercase + shudhu letter/digit rakho). Duidik theke pointer chalale
// mile na gele sathe sathe false — puro string ghurar dorkar nei.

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

// ---- UTTOR (short answer) ----
// Age clean koro (lowercase + shudhu letter), tarpor duidik theke pointer melao.
