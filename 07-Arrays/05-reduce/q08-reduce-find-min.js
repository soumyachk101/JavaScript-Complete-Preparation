/* =============================================================
   07-Arrays / 05-reduce / Q08
   ============================================================= */

// ---- QUESTION ----
// How do you find the cheapest product price using reduce()?

// ---- BEKKHA (Bangla) ----
// Max-er ulto - accumulator-e "ekhon porjonto sob-cheye chhoto" ta rakhi.
// Initial value abar prothom element, na hole bhul answer ashbe.
// Chaile Math.min(currentPrice, lowestSoFar) likhleo eki kaj hoy - aro chhoto code.
// Khali array-te ei approach undefined dey, tai age length check kora bhalo.

// ---- CODE ----
const productPrices = [499, 199, 1299, 89, 250];

const lowestPrice = productPrices.reduce(function (lowestSoFar, currentPrice) {
  return Math.min(lowestSoFar, currentPrice);
}, productPrices[0]);

console.log("productPrices ->", productPrices);
console.log("lowestPrice ->", lowestPrice);

const emptyPrices = [];
const lowestOfEmpty = emptyPrices.length === 0 ? null : emptyPrices.reduce(Math.min);
console.log("khali array hole ->", lowestOfEmpty);

// ---- OUTPUT ----
// productPrices -> [ 499, 199, 1299, 89, 250 ]
// lowestPrice -> 89
// khali array hole -> null

// ---- UTTOR (short answer) ----
// Min ber korte Math.min diye accumulator update koro, initial prothom element.
