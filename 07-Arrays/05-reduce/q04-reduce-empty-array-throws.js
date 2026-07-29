/* =============================================================
   07-Arrays / 05-reduce / Q04
   ============================================================= */

// ---- QUESTION ----
// Why does reduce() throw a TypeError on an empty array with no initial value?

// ---- BEKKHA (Bangla) ----
// Initial value nei mane accumulator-ta prothom element theke ashar kotha.
// Kintu array khali - kono prothom element nei, tai accumulator-i banano jay na.
// Tokhon JavaScript "Reduce of empty array with no initial value" TypeError dey.
// Real life-e API theke khali list ashlei ei crash hoy - tai initial value dao.

// ---- CODE ----
const emptyCart = [];

try {
  const brokenTotal = emptyCart.reduce(function (runningTotal, currentPrice) {
    return runningTotal + currentPrice;
  });
  console.log("brokenTotal ->", brokenTotal);
} catch (err) {
  console.log("error type ->", err.name);
  console.log("error message ->", err.message);
}

// ---- OUTPUT ----
// error type -> TypeError
// error message -> Reduce of empty array with no initial value

// ---- UTTOR (short answer) ----
// Khali array + initial value nei = TypeError, karon accumulator toiri kora jay na.
