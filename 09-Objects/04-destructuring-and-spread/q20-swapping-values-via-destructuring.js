/* =============================================================
   09-Objects / 04-destructuring-and-spread / Q20
   ============================================================= */

// ---- QUESTION ----
// How do you swap two values without a temporary variable?

// ---- EXPLANATION ----
// "[first, second] = [second, first]" builds an array from the current values
// first, then assigns its elements back - so both old values are safely captured
// before either variable is overwritten.
// The same trick works on object properties and array elements, not just variables.
// Common trap: a line starting with "[" continues the previous line when no
// semicolon ends it, so always terminate the statement above.

// ---- CODE ----
let firstPlayer = "Ana";
let secondPlayer = "Ben";
console.log("before:", firstPlayer, secondPlayer);

[firstPlayer, secondPlayer] = [secondPlayer, firstPlayer];
console.log("after :", firstPlayer, secondPlayer);

// Swapping two properties of an object.
const scoreBoard = { homeScore: 2, awayScore: 5 };
console.log("scoreBoard before:", scoreBoard);
[scoreBoard.homeScore, scoreBoard.awayScore] = [scoreBoard.awayScore, scoreBoard.homeScore];
console.log("scoreBoard after :", scoreBoard);

// A three-way rotation in a single statement.
let stageOne = "A";
let stageTwo = "B";
let stageThree = "C";
[stageOne, stageTwo, stageThree] = [stageThree, stageOne, stageTwo];
console.log("rotated:", stageOne, stageTwo, stageThree);

// ---- OUTPUT ----
// before: Ana Ben
// after : Ben Ana
// scoreBoard before: { homeScore: 2, awayScore: 5 }
// scoreBoard after : { homeScore: 5, awayScore: 2 }
// rotated: C A B

// ---- ANSWER ----
// Assign an array of the two values back into an array pattern; the right side
// is evaluated first, so no temporary variable is needed.
