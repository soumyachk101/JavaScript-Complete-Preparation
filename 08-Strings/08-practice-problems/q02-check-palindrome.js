/* =============================================================
   08-Strings / 08-practice-problems / Q02
   ============================================================= */

// ---- QUESTION ----
// Write a function that checks whether a string is a palindrome, ignoring
// letter case and all spaces.

// ---- EXPLANATION ----
// First normalize the string: lowercase it and remove all spaces.
// Then reverse the cleaned string and compare it to the original cleaned string.
// Trap: comparing without normalizing first would make "Never odd or even"
// show false, because the spaces and capital letters wouldn't match.

// ---- CODE ----
function isPalindrome(inputText) {
  const cleanedText = inputText.toLowerCase().split(" ").join("");
  const reversedText = cleanedText.split("").reverse().join("");
  return cleanedText === reversedText;
}

console.log("Test 1 (madam):", isPalindrome("madam"));
console.log("Test 2 (Never odd or even):", isPalindrome("Never odd or even"));
console.log("Test 3 (hello world):", isPalindrome("hello world"));
console.log("Test 4 (Nurses run):", isPalindrome("Nurses run"));

// ---- OUTPUT ----
// Test 1 (madam): true
// Test 2 (Never odd or even): true
// Test 3 (hello world): false
// Test 4 (Nurses run): true

// ---- ANSWER ----
// Lowercase it, remove spaces to get a cleaned string, then compare it to its reverse.
// If they match, it's a palindrome.
