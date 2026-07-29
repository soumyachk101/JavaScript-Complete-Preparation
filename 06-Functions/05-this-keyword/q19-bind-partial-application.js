/* =============================================================
   06-Functions / 05-this-keyword / Q19
   ============================================================= */

// ---- QUESTION ----
// How can bind be used to pre-fill some arguments of a function (partial application)?

// ---- BEKKHA (Bangla) ----
// bind-er prothom argument this, kintu tar pore je argument dao segulo
// permanently samne boshe jay. Ei technique-ke partial application bole.
// Jekhane this lagey na sekhane prothom argument null dewa hoy. Ekhane theke
// specialised function banano jay, jemon withGstEighteen.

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

// ---- UTTOR (short answer) ----
// bind(null, arg) diye argument age theke fix kore choto specialised function banano jay.
