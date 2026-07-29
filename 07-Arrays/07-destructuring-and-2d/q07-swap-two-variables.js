/* =============================================================
   07-Arrays / 07-destructuring-and-2d / Q07
   ============================================================= */

// ---- QUESTION ----
// Swap the values of two variables without a temporary variable, and explain
// why the line before the swap must end with a semicolon.

// ---- EXPLANATION ----
// [leftPlayer, rightPlayer] = [rightPlayer, leftPlayer] builds an array from the
// current values first, then unpacks it back into the two variables, so no temp is needed.
// Both reads happen before either write, which is why the swap is safe.
// Trap: without a semicolon on the previous line, JS glues the lines together and
// reads the [ as an index lookup on whatever came before - a confusing TypeError.
// Because it assigns, the variables must be let, never const.

// ---- CODE ----
let leftPlayer = "Anik";
let rightPlayer = "Borsha";

console.log("Step 1 - before swap:", leftPlayer, rightPlayer);

[leftPlayer, rightPlayer] = [rightPlayer, leftPlayer];
console.log("Step 2 - after swap :", leftPlayer, rightPlayer);

// Three-way rotation works the same way
let firstSeat = "A";
let secondSeat = "B";
let thirdSeat = "C";
[firstSeat, secondSeat, thirdSeat] = [thirdSeat, firstSeat, secondSeat];
console.log("Step 3 - rotated seats:", firstSeat, secondSeat, thirdSeat);

// Swapping two positions inside an array
const scoreBoard = [10, 20, 30];
[scoreBoard[0], scoreBoard[2]] = [scoreBoard[2], scoreBoard[0]];
console.log("Step 4 - swapped inside array:", scoreBoard);

// The missing-semicolon trap, reproduced safely
try {
  // The previous line has no semicolon, so JS reads it as previousValue[first, second]
  const brokenSnippet =
    "let firstBox = 1, secondBox = 2\n" +
    "const previousValue = null\n" +
    "[firstBox, secondBox] = [secondBox, firstBox]";
  new Function(brokenSnippet)();
} catch (err) {
  console.log("Step 5 - missing semicolon:", err.constructor.name, "-", err.message);
}

// ---- OUTPUT ----
// Step 1 - before swap: Anik Borsha
// Step 2 - after swap : Borsha Anik
// Step 3 - rotated seats: C A B
// Step 4 - swapped inside array: [ 30, 20, 10 ]
// Step 5 - missing semicolon: TypeError - Cannot set properties of null (setting '2')

// ---- ANSWER ----
// [a, b] = [b, a] swaps without a temporary because the right side is built first.
// End the previous line with a semicolon, or the leading [ is parsed as an index.
