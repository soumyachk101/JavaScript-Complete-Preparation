/* =============================================================
   08-Strings / 08-practice-problems / Q01
   ============================================================= */

// ---- QUESTION ----
// Write a function that takes a string and returns the same string with
// all of its characters in reverse order.

// ---- EXPLANATION ----
// Strings are immutable in JavaScript, so the original string can't be
// changed in place.
// Easy approach: split("") to make a character array, reverse() it, then
// join("") to build the string again.
// Trap: reverse() works on arrays, not strings. Writing
// "hello".reverse() directly throws a TypeError.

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
  // this is a mistake beginners make often
  "hello".reverse();
} catch (error) {
  console.log("Test 4 (string.reverse error):", error.constructor.name);
}

// ---- OUTPUT ----
// Test 1 (hello): olleh
// Test 2 (JavaScript): tpircSavaJ
// Test 3 (empty string): ""
// Test 4 (string.reverse error): TypeError

// ---- ANSWER ----
// split -> reverse -> join reverses the string in three steps.
// Remember that reverse() is only an array method, not a string method.
