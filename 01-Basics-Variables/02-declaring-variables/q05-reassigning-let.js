/* =============================================================
   01-Basics-Variables / 02-declaring-variables / Q05
   ============================================================= */

// ---- QUESTION ----
// Can a let variable change its value AND its type later in the program?

// ---- EXPLANATION ----
// Yes -- let can be given a new value as many times as you like, and since
// JavaScript is dynamically typed, the type can change too (number to string).
// But being able to do this doesn't mean you SHOULD. Keep one kind of value
// in one variable, or your code fills up with typeof checks later.

// ---- CODE ----
let orderStatus = 1;
console.log("orderStatus =", orderStatus, "| type:", typeof orderStatus);

orderStatus = "shipped";
console.log("orderStatus =", orderStatus, "| type:", typeof orderStatus);

orderStatus = true;
console.log("orderStatus =", orderStatus, "| type:", typeof orderStatus);

let stableStatus = "pending";
stableStatus = "delivered";
console.log("Better habit, always a string:", stableStatus, "| type:", typeof stableStatus);

// ---- OUTPUT ----
// orderStatus = 1 | type: number
// orderStatus = shipped | type: string
// orderStatus = true | type: boolean
// Better habit, always a string: delivered | type: string

// ---- ANSWER ----
// With let, both the value and type can change, but keeping one type per
// variable is the better habit.
