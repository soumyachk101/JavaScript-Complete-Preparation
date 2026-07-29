/* =============================================================
   06-Functions / 01-function-basics / Q11
   ============================================================= */

// ---- QUESTION ----
// How do you write an IIFE using an arrow function and pass arguments to it?

// ---- EXPLANATION ----
// Arrow IIFE: `(() => { ... })();` - same behavior, shorter to write.
// Arguments can also be passed, like `((taxRate) => {...})(0.18)`.
// Arrow IIFEs are more common in modern code, especially for async setup.
// Bug: if the arrow function is left outside the parentheses before calling `()`, it won't work.

// ---- CODE ----
(() => {
  console.log("arrow IIFE ran");
})();

const priceWithTax = ((basePrice, taxRate) => {
  return basePrice + basePrice * taxRate;
})(1000, 0.18);

console.log("price with tax ->", priceWithTax);

const startupLog = (() => "app ready")();
console.log("short arrow IIFE ->", startupLog);

// ---- OUTPUT ----
// arrow IIFE ran
// price with tax -> 1180
// short arrow IIFE -> app ready

// ---- ANSWER ----
// `(() => {})()` is an arrow IIFE - it runs immediately and can also take arguments.
