/* =============================================================
   07-Arrays / 07-destructuring-and-2d / Q03
   ============================================================= */

// ---- QUESTION ----
// Ask for four variables from an array that only has two elements and show
// what the extra variables hold, including what happens if you use them.

// ---- EXPLANATION ----
// For positions beyond what the array has, JS considers them "empty" and gives
// undefined - no error, because reading a missing index simply means undefined.
// This is why destructuring is "safe" but "silent" - a bug can stay hidden.
// Trap: calling .toUpperCase() on undefined throws a TypeError, so check first.

// ---- CODE ----
const availablePlayers = ["Nusrat", "Sabbir"];

console.log("Step 1 - available players:", availablePlayers);

const [playerOne, playerTwo, playerThree, playerFour] = availablePlayers;
console.log("Step 2 - playerOne  :", playerOne);
console.log("Step 2 - playerTwo  :", playerTwo);
console.log("Step 2 - playerThree:", playerThree);
console.log("Step 2 - playerFour :", playerFour);

console.log("Step 3 - typeof playerThree:", typeof playerThree);
console.log("Step 3 - is playerThree undefined?", playerThree === undefined);

// What happens if you call a method on undefined?
try {
  console.log("Step 4 - trying playerThree.toUpperCase()");
  console.log(playerThree.toUpperCase());
} catch (err) {
  console.log("Step 4 - caught error:", err.message);
}

// Safe way: check before using it
const safeThirdPlayer = playerThree === undefined ? "no player" : playerThree;
console.log("Step 5 - safeThirdPlayer:", safeThirdPlayer);

// ---- OUTPUT ----
// Step 1 - available players: [ 'Nusrat', 'Sabbir' ]
// Step 2 - playerOne  : Nusrat
// Step 2 - playerTwo  : Sabbir
// Step 2 - playerThree: undefined
// Step 2 - playerFour : undefined
// Step 3 - typeof playerThree: undefined
// Step 3 - is playerThree undefined? true
// Step 4 - trying playerThree.toUpperCase()
// Step 4 - caught error: Cannot read properties of undefined (reading 'toUpperCase')
// Step 5 - safeThirdPlayer: no player

// ---- ANSWER ----
// Requesting more variables than there are elements makes the extras undefined, no error.
// But calling a method on undefined throws a TypeError, so check first.
