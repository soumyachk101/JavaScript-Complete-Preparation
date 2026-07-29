/* =============================================================
   01-Basics-Variables / 02-declaring-variables / Q16
   ============================================================= */

// ---- QUESTION ----
// What is the difference between counter++ and ++counter?

// ---- EXPLANATION ----
// Both add one. The difference is what the expression hands back.
// counter++ (postfix) returns the OLD value and then increments.
// ++counter (prefix) increments first and returns the NEW value.
// If you use it as a standalone statement the difference does not matter, but
// inside a larger expression it changes the result.

// ---- CODE ----
let counter = 5;

console.log("counter++ returns:", counter++);   // returns 5, counter becomes 6
console.log("counter is now:", counter);

console.log("++counter returns:", ++counter);   // counter becomes 7, returns 7
console.log("counter is now:", counter);

let itemCount = 5;
const total = itemCount++ + ++itemCount;        // 5 + 7
console.log("mixed expression total:", total, "| itemCount:", itemCount);

// ---- OUTPUT ----
// counter++ returns: 5
// counter is now: 6
// ++counter returns: 7
// counter is now: 7
// mixed expression total: 12 | itemCount: 7

// ---- ANSWER ----
// Postfix returns the old value then increments; prefix increments then
// returns the new value.
