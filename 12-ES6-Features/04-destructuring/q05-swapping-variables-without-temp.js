/* =============================================================
   12-ES6-Features / 04-destructuring / Q05
   ============================================================= */

// ---- QUESTION ----
// How does destructuring let you swap two variables without a temporary
// variable?

// ---- EXPLANATION ----
// In a destructuring assignment the right-hand side is fully evaluated into an
// array first, and only then are the left-hand names assigned.
// That ordering means [first, second] = [second, first] reads both old values
// before either name is overwritten, so no temporary holder is needed.
// The variables must already exist and be reassignable, so use let, not const.
// The trap is automatic semicolon insertion: a line starting with [ is glued to
// the previous line, so always end the previous statement with a semicolon.

// ---- CODE ----
let leftHand = "spoon";
let rightHand = "fork";
console.log("before:", leftHand, rightHand);

// old way - temporary variable
let temporaryHolder = leftHand;
leftHand = rightHand;
rightHand = temporaryHolder;
console.log("after temp swap:", leftHand, rightHand);

// new way - destructuring assignment (note the semicolon on the line above)
[leftHand, rightHand] = [rightHand, leftHand];
console.log("after destructuring swap:", leftHand, rightHand);

// it scales to a three-way rotation just as easily
let firstRunner = "Amit";
let secondRunner = "Bela";
let thirdRunner = "Chandan";
[firstRunner, secondRunner, thirdRunner] = [thirdRunner, firstRunner, secondRunner];
console.log("rotated:", firstRunner, secondRunner, thirdRunner);

// it also works on array slots
const scoreBoard = [10, 20];
[scoreBoard[0], scoreBoard[1]] = [scoreBoard[1], scoreBoard[0]];
console.log("swapped slots:", scoreBoard);

// ---- OUTPUT ----
// before: spoon fork
// after temp swap: fork spoon
// after destructuring swap: spoon fork
// rotated: Chandan Amit Bela
// swapped slots: [ 20, 10 ]

// ---- ANSWER ----
// [first, second] = [second, first] builds the right side before assigning, so
// both old values are safely read; declare the names with let and keep the
// semicolon on the preceding line.
