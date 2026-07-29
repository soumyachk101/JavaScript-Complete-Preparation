/* =============================================================
   08-Strings / 08-practice-problems / Q02
   ============================================================= */

// ---- QUESTION ----
// Write a function that checks whether a string is a palindrome, ignoring
// letter case and all spaces.

// ---- BEKKHA (Bangla) ----
// Age string-ke normalize korte hobe: lowercase-e ano ar sob space sarao.
// Tarpor cleaned string-ke ulto koro ar original cleaned-er sathe milao.
// Trap: normalize na kore direct compare korle "Never odd or even" false
// dekhabe, karon space ar capital letter match korbe na.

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
// placeholder

// ---- UTTOR (short answer) ----
// Lowercase kore space sariye cleaned string banao, tarpor tar reverse-er
// sathe compare koro. Same hole palindrome.
