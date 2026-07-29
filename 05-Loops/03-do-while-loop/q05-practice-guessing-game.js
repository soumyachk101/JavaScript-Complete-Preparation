/* =============================================================
   05-Loops / 03-do-while-loop / Q05  (PRACTICE)
   ============================================================= */

// ---- QUESTION ----
// Simulate a number guessing game with do-while: keep guessing until the
// guess matches the secret number, and report how many guesses it took.

// ---- BEKKHA (Bangla) ----
// Asol game-e prompt() diye user-er input nito. Ekhane sei jaygay ekta
// fixed list-er guess use kora holo, jate node-e cholé.
// do-while thik karon prothom guess-ta korte-i hobe.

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
    console.log(currentGuess, "-> aro boro number bhabo");
  } else if (currentGuess > secretNumber) {
    console.log(currentGuess, "-> aro choto number bhabo");
  } else {
    console.log(currentGuess, "-> thik dhorecho!");
  }
} while (currentGuess !== secretNumber && guessIndex < guessList.length);

console.log("moot guess laglo:", guessCount);

// ---- OUTPUT ----
// 3 -> aro boro number bhabo
// 9 -> aro choto number bhabo
// 7 -> thik dhorecho!
// moot guess laglo: 3

// ---- UTTOR (short answer) ----
// do { guess nao; compare koro } while (mele ni ar guess baki ache);
