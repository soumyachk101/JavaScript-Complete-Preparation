/* =============================================================
   08-Strings / 08-practice-problems / Q23
   ============================================================= */

// ---- QUESTION ----
// Write a function that run-length encodes a string, turning "aaabb" into
// "a3b2", and returns the original string when encoding does not help.

// ---- EXPLANATION ----
// Walk the string keeping a run counter. While the next character equals the
// current one, keep counting; when it changes, append the character plus its
// count and reset the counter to 1.
// The last run has no character after it to trigger the flush, so append it
// after the loop ends (or loop to length inclusive).
// Trap: run-length encoding is only a compression when there are repeats.
// "abcd" encodes to "a1b1c1d1", which is twice as long, so compare the two
// lengths at the end and return whichever string is shorter.

// ---- CODE ----
function runLengthEncode(inputText) {
  if (inputText.length === 0) {
    return "";
  }
  let encodedText = "";
  let runCharacter = inputText[0];
  let runLength = 1;

  for (let index = 1; index <= inputText.length; index += 1) {
    if (inputText[index] === runCharacter) {
      runLength += 1;
    } else {
      encodedText += runCharacter + runLength;
      runCharacter = inputText[index];
      runLength = 1;
    }
  }
  return encodedText.length < inputText.length ? encodedText : inputText;
}

console.log("Test 1:", runLengthEncode("aaabb"));
console.log("Test 2:", runLengthEncode("wwwwaaadexxxxxxywww"));
console.log("Test 3:", runLengthEncode("abcd"));

// ---- OUTPUT ----
// Test 1: a3b2
// Test 2: w4a3d1e1x6y1w3
// Test 3: abcd

// ---- ANSWER ----
// Count consecutive runs and emit character + count, flushing the final run after
// the loop; return the original when the encoded form is not shorter.
