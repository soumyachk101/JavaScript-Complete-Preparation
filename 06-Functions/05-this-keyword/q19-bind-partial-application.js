/* =============================================================
   06-Functions / 05-this-keyword / Q19
   ============================================================= */

// ---- QUESTION ----
// How can bind be used to pre-fill some arguments of a function (partial application)?

// ---- EXPLANATION ----
// bind's first argument is this, but any arguments given after it get
// permanently locked in place. This technique is called partial application.
// Where this isn't needed, null is given as the first argument.
// This lets you create specialized functions, like withGstEighteen.

// ---- CODE ----
function calculatePriceWithTax(taxRate, basePrice) {
  return basePrice + basePrice * taxRate;
}

const withGstEighteen = calculatePriceWithTax.bind(null, 0.18);
const withGstFive = calculatePriceWithTax.bind(null, 0.05);

console.log("500 taka + 18% GST ->", withGstEighteen(500));
console.log("500 taka + 5% GST ->", withGstFive(500));

// ---- OUTPUT ----
// 500 taka + 18% GST -> 590
// 500 taka + 5% GST -> 525

// ---- ANSWER ----
// bind(null, arg) locks an argument in ahead of time, creating a small specialized function.
