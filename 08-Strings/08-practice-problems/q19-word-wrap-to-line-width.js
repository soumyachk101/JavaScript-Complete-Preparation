/* =============================================================
   08-Strings / 08-practice-problems / Q19
   ============================================================= */

// ---- QUESTION ----
// Write a function that wraps a paragraph of text so that no line is longer
// than a given number of characters, without ever splitting a word in half.

// ---- EXPLANATION ----
// Split the text into words, then keep adding words to the current line while
// the line still fits. When the next word would overflow, push the current
// line and start a fresh one with that word.
// The width check must include the space that joins the two words, so compare
// currentLine.length + 1 + word.length against the limit.
// Trap: a single word longer than the limit can never fit — it gets its own
// line and is left unbroken instead of being cut.

// ---- CODE ----
function wrapTextToWidth(inputText, lineWidth) {
  const words = inputText.split(/\s+/).filter((word) => word.length > 0);
  const wrappedLines = [];
  let currentLine = "";

  for (const currentWord of words) {
    if (currentLine === "") {
      currentLine = currentWord;
    } else if (currentLine.length + 1 + currentWord.length <= lineWidth) {
      currentLine = currentLine + " " + currentWord;
    } else {
      wrappedLines.push(currentLine);
      currentLine = currentWord;
    }
  }
  if (currentLine !== "") {
    wrappedLines.push(currentLine);
  }
  return wrappedLines.join("\n");
}

console.log("Test 1:\n" + wrapTextToWidth("JavaScript strings are immutable values", 15));
console.log("Test 2:\n" + wrapTextToWidth("the quick brown fox jumps over the lazy dog", 10));
console.log("Test 3:\n" + wrapTextToWidth("short internationalization word", 8));

// ---- OUTPUT ----
// Test 1:
// JavaScript
// strings are
// immutable
// values
// Test 2:
// the quick
// brown fox
// jumps over
// the lazy
// dog
// Test 3:
// short
// internationalization
// word

// ---- ANSWER ----
// Greedily fill each line word by word and start a new line when the next word
// would push past the width; oversized single words stay whole on their own line.
