/* =============================================================
   06-Functions / 08-practice-problems / Q07
   ============================================================= */

// ---- QUESTION ----
// Write a function that checks whether a piece of text is a palindrome,
// ignoring spaces, punctuation and letter case.

// ---- BEKKHA (Bangla) ----
// Prothome text clean koro: lowercase + regex diye letter ar digit chara sob
// baad dao. Tarpor reverse kore original er sathe milao.
// Clean na korle "A man, a plan, a canal: Panama" false ashbe, karon comma ar
// space reverse e ulta jaygay chole jay.
// Common bug: `reverse()` string e nei -- ota Array method, tai split -> reverse
// -> join korte hoy.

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

// ---- UTTOR (short answer) ----
// Clean koro, split-reverse-join koro, tarpor compare koro.
// String e sorasori reverse() nei, array te ache.
