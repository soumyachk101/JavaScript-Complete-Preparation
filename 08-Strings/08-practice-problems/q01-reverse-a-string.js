/* =============================================================
   08-Strings / 08-practice-problems / Q01
   ============================================================= */

// ---- QUESTION ----
// Write a function that takes a string and returns the same string with
// all of its characters in reverse order.

// ---- BEKKHA (Bangla) ----
// String JavaScript-e immutable, tai original string-ke jaygay bodlano jabe na.
// Sohoj approach: split("") diye character-er array banao, reverse() koro,
// tarpor join("") diye abar string bana.
// Trap: reverse() array-r upor kaj kore, string-er upor na. Direct
// "hello".reverse() likhle TypeError khabe.

// ---- CODE ----
function reverseString(inputText) {
  const characterList = inputText.split("");
  const reversedList = characterList.reverse();
  return reversedList.join("");
}

console.log("Test 1 (hello):", reverseString("hello"));
console.log("Test 2 (JavaScript):", reverseString("JavaScript"));
console.log("Test 3 (empty string):", JSON.stringify(reverseString("")));

try {
  // ei bhul-ta beginner-ra prai kore
  "hello".reverse();
} catch (error) {
  console.log("Test 4 (string.reverse error):", error.constructor.name);
}

// ---- OUTPUT ----
// placeholder

// ---- UTTOR (short answer) ----
// split -> reverse -> join, ei tin step-e string ulto hoye jay.
// Mone rakhbe reverse() shudhu array-r method, string-er noy.
