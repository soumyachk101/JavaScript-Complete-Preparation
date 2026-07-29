/* =============================================================
   06-Functions / 07-recursion / Q13
   ============================================================= */

// ---- QUESTION ----
// Reverse a string using recursion instead of a loop or the built-in array reverse.

// ---- BEKKHA (Bangla) ----
// Idea: prothom character ke bad diye baki ongsho reverse koro, tarpor prothom ta sesh e joro.
// Base case: khali string ba ek character er string - segulo already reversed.
// slice(1) proti call e string ek character choto kore, tai base case e pouchay.
// WHY: string ke "first + rest" hisebe bhabte parle onek string problem sohoj hoye jay.
// Common bug: slice(1) er bodole slice(0) pathano -> string chhoto hoy na, stack overflow.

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

// ---- UTTOR (short answer) ----
// reverse(text) = reverse(text.slice(1)) + text[0], base case length <= 1.
// Proti call e string ek character kome, tai recursion thame.
