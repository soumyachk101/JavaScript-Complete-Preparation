/* =============================================================
   12-ES6-Features / 02-arrow-functions / Q21
   ============================================================= */

// ---- QUESTION ----
// How does an arrow that returns another arrow give you currying and reusable
// preset functions?

// ---- EXPLANATION ----
// Because the concise body returns whatever expression follows =>, that
// expression can itself be an arrow: (rate) => (amount) => amount * rate.
// Calling the outer one returns a specialised inner function that closes over the
// first argument, so you build presets like withVat or withDiscount once and
// reuse them.
// Read the chain left to right - each => consumes one more argument.
// The trap: it is still one argument per call, so multiply(2)(3) works but
// multiply(2, 3) ignores the second argument entirely.

// ---- CODE ----
const multiplyBy = (factor) => (value) => value * factor;
const applyTax = (ratePercent) => (amount) => amount + (amount * ratePercent) / 100;

const double = multiplyBy(2);
const triple = multiplyBy(3);
const withVat = applyTax(20);

console.log("double(7)   :", double(7));
console.log("triple(7)   :", triple(7));
console.log("called at once:", multiplyBy(4)(7));
console.log("second arg ignored:", multiplyBy(4, 100)(7));
console.log("withVat(100):", withVat(100));
console.log("reused on a list:", [10, 20, 30].map(withVat));

// ---- OUTPUT ----
// double(7)   : 14
// triple(7)   : 21
// called at once: 28
// second arg ignored: 28
// withVat(100): 120
// reused on a list: [ 12, 24, 36 ]

// ---- ANSWER ----
// An arrow can return another arrow, so each call fixes one argument and hands
// back a specialised function you can name and reuse.
