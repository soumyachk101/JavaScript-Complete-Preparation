/* =============================================================
   03-Operators / 02-assignment / Q10
   ============================================================= */

// ---- QUESTION ----
// How do you swap two variables without a temporary variable?

// ---- EXPLANATION ----
// "[first, second] = [second, first]" builds an array from the CURRENT values
// first, then destructures it back into the variables - so no temporary name is
// needed.
// This works because the right side is fully evaluated before anything is
// written to the left.
// Two array elements can be swapped the same way, which makes sorting code short.
// A semicolon before a line starting with [ matters, otherwise the previous line
// is parsed as an index access.

// ---- CODE ----
let leftHand = "rock";
let rightHand = "paper";
console.log("before swap:", leftHand, "/", rightHand);

[leftHand, rightHand] = [rightHand, leftHand];
console.log("after swap :", leftHand, "/", rightHand);

// The old way, for comparison.
let firstBox = 1;
let secondBox = 2;
const temporaryHolder = firstBox;
firstBox = secondBox;
secondBox = temporaryHolder;
console.log("temp-variable swap:", firstBox, secondBox);

// Swapping array elements in place.
const scoreBoard = [10, 20, 30, 40];
[scoreBoard[0], scoreBoard[3]] = [scoreBoard[3], scoreBoard[0]];
console.log("swapped array:", scoreBoard);

// Rotating three values at once.
let alphaSlot = "A";
let betaSlot = "B";
let gammaSlot = "C";
[alphaSlot, betaSlot, gammaSlot] = [gammaSlot, alphaSlot, betaSlot];
console.log("rotated:", alphaSlot, betaSlot, gammaSlot);

// ---- OUTPUT ----
// before swap: rock / paper
// after swap : paper / rock
// temp-variable swap: 2 1
// swapped array: [ 40, 20, 30, 10 ]
// rotated: C A B

// ---- ANSWER ----
// [first, second] = [second, first] swaps in one line because the right side is
// built before the left side is written.
