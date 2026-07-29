/* =============================================================
   07-Arrays / 07-destructuring-and-2d / Q03
   ============================================================= */

// ---- QUESTION ----
// Ask for four variables from an array that only has two elements and show
// what the extra variables hold, including what happens if you use them.

// ---- BEKKHA (Bangla) ----
// Array-e joto element nei, tar por-er position gulo "khali", tai JS
// undefined dey - error dey na, karon missing index pora manei undefined.
// Ei jonno destructuring "safe" kintu "silent" - bug lukiye thake.
// Trap: undefined er upor .toUpperCase() korle TypeError, tai check koro.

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

// Undefined-er upor method call korle ki hoy?
try {
  console.log("Step 4 - trying playerThree.toUpperCase()");
  console.log(playerThree.toUpperCase());
} catch (err) {
  console.log("Step 4 - caught error:", err.message);
}

// Safe way: use korar age check koro
const safeThirdPlayer = playerThree === undefined ? "no player" : playerThree;
console.log("Step 5 - safeThirdPlayer:", safeThirdPlayer);

// ---- OUTPUT ----
// (auto)

// ---- UTTOR (short answer) ----
// Beshi variable chaile extra gulo undefined hoy, error hoy na.
// Kintu undefined-e method call korle TypeError, tai age check koro.
