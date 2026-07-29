/* =============================================================
   06-Functions / 07-recursion / Q13
   ============================================================= */

// ---- QUESTION ----
// Reverse a string using recursion instead of a loop or the built-in array reverse.

// ---- EXPLANATION ----
// Idea: drop the first character, reverse the rest, then attach the first character at the end.
// Base case: an empty string or a single character - these are already reversed.
// slice(1) shrinks the string by one character each call, so it reaches the base case.
// WHY: thinking of a string as "first + rest" makes many string problems easier.
// Common bug: passing slice(0) instead of slice(1) -> the string never shrinks, stack overflow.

// ---- CODE ----
function reverseString(inputText) {
  if (inputText.length <= 1) {
    return inputText;
  }
  const firstCharacter = inputText[0];
  const remainingText = inputText.slice(1);
  return reverseString(remainingText) + firstCharacter;
}

const wordList = ["", "a", "cat", "Soumya", "recursion"];
for (const wordValue of wordList) {
  console.log('reverseString("' + wordValue + '") = "' + reverseString(wordValue) + '"');
}

// ---- OUTPUT ----
// reverseString("") = ""
// reverseString("a") = "a"
// reverseString("cat") = "tac"
// reverseString("Soumya") = "aymuoS"
// reverseString("recursion") = "noisrucer"

// ---- ANSWER ----
// reverse(text) = reverse(text.slice(1)) + text[0], base case length <= 1.
// The string shrinks by one character each call, so recursion stops.
