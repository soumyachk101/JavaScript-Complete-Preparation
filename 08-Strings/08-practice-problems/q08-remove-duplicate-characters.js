/* =============================================================
   08-Strings / 08-practice-problems / Q08
   ============================================================= */

// ---- QUESTION ----
// Write a function that removes duplicate characters from a string, keeping
// only the first occurrence of each character in its original order.

// ---- BEKKHA (Bangla) ----
// Ekta result string rakho, tarpor loop-e protita character-er jonno dekho
// result-e already ache kina includes() diye. Na thakle add koro.
// Ei bhabe original order thik thake.
// Trap: age sort kore duplicate sarale order noshto hoye jay - question-e
// order rakhte bola hoyeche.

// ---- CODE ----
function removeDuplicateCharacters(inputText) {
  let uniqueText = "";

  for (const currentCharacter of inputText) {
    if (!uniqueText.includes(currentCharacter)) {
      uniqueText = uniqueText + currentCharacter;
    }
  }
  return uniqueText;
}

console.log("Test 1 (programming):", removeDuplicateCharacters("programming"));
console.log("Test 2 (aabbcc):", removeDuplicateCharacters("aabbcc"));
console.log("Test 3 (hello world):", removeDuplicateCharacters("hello world"));
console.log("Test 4 (abcd):", removeDuplicateCharacters("abcd"));

// ---- OUTPUT ----
// placeholder

// ---- UTTOR (short answer) ----
// Result string-e character add koro shudhu jodi age theke na thake -
// tahole order-o thik thake, duplicate-o baad jay.
