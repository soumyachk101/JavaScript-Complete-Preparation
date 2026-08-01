/* =============================================================
   03-Operators / 01-arithmetic / Q10
   ============================================================= */

// ---- QUESTION ----
// What is the difference between counter++ and ++counter?

// ---- EXPLANATION ----
// Both add one to the variable. The difference is only the VALUE of the
// expression itself.
// ++counter increments first and evaluates to the NEW value.
// counter++ evaluates to the OLD value and increments afterwards.
// When the result is not used - a for loop header, a standalone statement -
// they are interchangeable, so pick one and stay consistent.
// The trap is using the return value inside a bigger expression, where the
// off-by-one is silent.

// ---- CODE ----
let prefixCounter = 5;
console.log("++prefixCounter returns:", ++prefixCounter, "| variable is now:", prefixCounter);

let postfixCounter = 5;
console.log("postfixCounter++ returns:", postfixCounter++, "| variable is now:", postfixCounter);

// The silent off-by-one when the value is used.
const scoreList = [10, 20, 30];
let readIndex = 0;
console.log("scoreList[readIndex++] :", scoreList[readIndex++], "| readIndex now:", readIndex);

let writeIndex = 0;
console.log("scoreList[++writeIndex]:", scoreList[++writeIndex], "| writeIndex now:", writeIndex);

// -- works the same way.
let stockCount = 3;
console.log("stockCount-- returns:", stockCount--, "| variable is now:", stockCount);

// ---- OUTPUT ----
// ++prefixCounter returns: 6 | variable is now: 6
// postfixCounter++ returns: 5 | variable is now: 6
// scoreList[readIndex++] : 10 | readIndex now: 1
// scoreList[++writeIndex]: 20 | writeIndex now: 1
// stockCount-- returns: 3 | variable is now: 2

// ---- ANSWER ----
// ++counter returns the new value, counter++ returns the old one; both leave the
// variable increased by one.
