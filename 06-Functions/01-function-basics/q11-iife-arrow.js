/* =============================================================
   06-Functions / 01-function-basics / Q11
   ============================================================= */

// ---- QUESTION ----
// How do you write an IIFE using an arrow function and pass arguments to it?

// ---- BEKKHA (Bangla) ----
// Arrow diye IIFE: `(() => { ... })();` - kaaj eki, likhte chhoto.
// Argument-o pathano jay, jemon `((taxRate) => {...})(0.18)`.
// Modern code-e arrow IIFE beshi dekha jay, especially async setup-er jonno.
// Bug: arrow function-take bracket-er baire rekhe `()` dile chole na.

// ---- CODE ----
(() => {
  console.log("arrow IIFE cholechhe");
})();

const priceWithTax = ((basePrice, taxRate) => {
  return basePrice + basePrice * taxRate;
})(1000, 0.18);

console.log("tax soho dam ->", priceWithTax);

const startupLog = (() => "app ready")();
console.log("chhoto arrow IIFE ->", startupLog);

// ---- OUTPUT ----
// arrow IIFE cholechhe
// tax soho dam -> 1180
// chhoto arrow IIFE -> app ready

// ---- UTTOR (short answer) ----
// `(() => {})()` holo arrow IIFE - sathe sathe chole ar argument-o ney.
