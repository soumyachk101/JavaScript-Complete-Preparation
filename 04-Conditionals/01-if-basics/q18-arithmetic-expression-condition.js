/* =============================================================
   04-Conditionals / 01-if-basics / Q18
   ============================================================= */

// ---- QUESTION ----
// How can an arithmetic expression such as the remainder operator `%` be
// used to build an `if` condition for even and odd numbers?

// ---- EXPLANATION ----
// `%` (remainder / modulo) gives what's left over after division.
// `orderNumber % 2 === 0` means even, `!== 0` means odd.
// Notice: `%` itself is not the condition, it produces a number - we then compare it.
// You could even write it as a shortcut: `if (orderNumber % 2)` - because 1 is
// truthy and 0 is falsy.
// But writing `=== 0` is much easier to read, so it's better for beginners.

// ---- CODE ----
const orderNumber = 7;
const totalItems = 12;

console.log("orderNumber =", orderNumber);
console.log("orderNumber % 2 ->", orderNumber % 2);

if (orderNumber % 2 === 0) {
  console.log("This line won't print, 7 is not even");
}

if (orderNumber % 2 !== 0) {
  console.log("orderNumber is an odd number");
}

console.log("totalItems % 3 ->", totalItems % 3);

if (totalItems % 3 === 0) {
  console.log("totalItems divides evenly by 3");
}

if (orderNumber % 2) {
  console.log("Truthy shortcut: 1 is truthy, so it's treated as odd");
}

// ---- OUTPUT ----
// orderNumber = 7
// orderNumber % 2 -> 1
// orderNumber is an odd number
// totalItems % 3 -> 0
// totalItems divides evenly by 3
// Truthy shortcut: 1 is truthy, so it's treated as odd

// ---- ANSWER ----
// % gives a remainder, which is then compared to build a condition: x % 2 === 0 -> even.
// Just x % 2 works too, because 1 is truthy and 0 is falsy.
