/* =============================================================
   05-Loops / 03-do-while-loop / Q05  (PRACTICE)
   ============================================================= */

// ---- QUESTION ----
// Simulate a number guessing game with do-while: keep guessing until the
// guess matches the secret number, and report how many guesses it took.

// ---- EXPLANATION ----
// In a real game, prompt() would take user input. Here a fixed list of
// guesses is used instead, so it runs fine in Node.
// do-while fits well because the first guess must happen no matter what.

// ---- CODE ----
const secretNumber = 7;
const guessList = [3, 9, 7];
let guessIndex = 0;
let currentGuess;
let guessCount = 0;

do {
  currentGuess = guessList[guessIndex];
  guessIndex++;
  guessCount++;

  if (currentGuess < secretNumber) {
    console.log(currentGuess, "-> try a bigger number");
  } else if (currentGuess > secretNumber) {
    console.log(currentGuess, "-> try a smaller number");
  } else {
    console.log(currentGuess, "-> correct guess!");
  }
} while (currentGuess !== secretNumber && guessIndex < guessList.length);

console.log("total guesses taken:", guessCount);

// ---- OUTPUT ----
// 3 -> try a bigger number
// 9 -> try a smaller number
// 7 -> correct guess!
// total guesses taken: 3

// ---- ANSWER ----
// do { take a guess; compare } while (not matched and guesses remain);
