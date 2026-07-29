/* =============================================================
   05-Loops / 02-while-loop / Q21
   ============================================================= */

// ---- QUESTION ----
// How do you walk through a string with an index pointer in a while loop to
// split it into words?

// ---- EXPLANATION ----
// A pointer is just a number holding the current reading position. The outer
// loop keeps going while the pointer is inside the string, and each inner loop
// moves the pointer forward over one kind of character.
// First skip the spaces, then collect characters until the next space; that pair
// of inner loops turns a flat string into tokens without any regular expression.
// This is the core idea behind every hand-written parser, and the same shape
// works for numbers, quoted text, or operators.

// ---- CODE ----
function splitIntoWords(inputText) {
  const wordList = [];
  let pointerIndex = 0;

  while (pointerIndex < inputText.length) {
    while (pointerIndex < inputText.length && inputText[pointerIndex] === " ") {
      pointerIndex++;
    }

    let currentWord = "";
    while (pointerIndex < inputText.length && inputText[pointerIndex] !== " ") {
      currentWord = currentWord + inputText[pointerIndex];
      pointerIndex++;
    }

    if (currentWord !== "") {
      wordList.push(currentWord);
      console.log("  token found:", currentWord, "| pointer now at:", pointerIndex);
    }
  }

  return wordList;
}

const sentenceText = "  learn while loops   properly ";
const foundWords = splitIntoWords(sentenceText);
console.log("words:", foundWords);
console.log("word count:", foundWords.length);

// ---- OUTPUT ----
//   token found: learn | pointer now at: 7
//   token found: while | pointer now at: 13
//   token found: loops | pointer now at: 19
//   token found: properly | pointer now at: 30
// words: [ 'learn', 'while', 'loops', 'properly' ]
// word count: 4

// ---- ANSWER ----
// Keep an index variable and move it forward with inner while loops — one to
// skip separators and one to collect the characters of a token.
