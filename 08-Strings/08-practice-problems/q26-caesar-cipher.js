/* =============================================================
   08-Strings / 08-practice-problems / Q26
   ============================================================= */

// ---- QUESTION ----
// Write a function that applies a Caesar cipher to a string, shifting letters
// by a given amount while preserving case and leaving non-letters untouched.

// ---- EXPLANATION ----
// Convert each letter to a 0-25 offset by subtracting the code of "a" or "A",
// add the shift, take it modulo 26 to wrap z round to a, then add the base
// code back with String.fromCharCode.
// Keeping a separate base per case is what preserves uppercase and lowercase.
// Trap 1: in JavaScript -3 % 26 is -3, not 23, so normalise the shift with
// ((shiftAmount % 26) + 26) % 26 before using it, otherwise negative shifts
// produce garbage characters.
// Trap 2: digits, spaces and punctuation must pass through unchanged.

// ---- CODE ----
function caesarCipher(inputText, shiftAmount) {
  const normalisedShift = ((shiftAmount % 26) + 26) % 26;
  let cipheredText = "";

  for (const currentCharacter of inputText) {
    const characterCode = currentCharacter.charCodeAt(0);
    let baseCode = -1;

    if (currentCharacter >= "a" && currentCharacter <= "z") {
      baseCode = "a".charCodeAt(0);
    } else if (currentCharacter >= "A" && currentCharacter <= "Z") {
      baseCode = "A".charCodeAt(0);
    }

    if (baseCode === -1) {
      cipheredText += currentCharacter;
    } else {
      const shiftedOffset = (characterCode - baseCode + normalisedShift) % 26;
      cipheredText += String.fromCharCode(baseCode + shiftedOffset);
    }
  }
  return cipheredText;
}

console.log("Test 1:", caesarCipher("Attack at dawn!", 3));
console.log("Test 2:", caesarCipher("Dwwdfn dw gdzq!", -3));
console.log("Test 3:", caesarCipher("Zebra-123 xyz", 5));

// ---- OUTPUT ----
// Test 1: Dwwdfn dw gdzq!
// Test 2: Attack at dawn!
// Test 3: Ejgwf-123 cde

// ---- ANSWER ----
// Shift within a 0-25 offset from the case-specific base code and wrap with % 26;
// normalise negative shifts first and copy non-letters straight through.
