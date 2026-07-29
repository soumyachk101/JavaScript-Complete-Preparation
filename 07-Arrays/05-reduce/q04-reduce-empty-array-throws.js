/* =============================================================
   07-Arrays / 05-reduce / Q04
   ============================================================= */

// ---- QUESTION ----
// Why does reduce() throw a TypeError on an empty array with no initial value?

// ---- EXPLANATION ----
// Without an initial value, the accumulator is expected to come from the first element.
// But the array is empty - there is no first element, so the accumulator can't be created at all.
// So JavaScript throws a TypeError: "Reduce of empty array with no initial value".
// In real life, this crash happens the moment an API returns an empty list - so always give an initial value.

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

// ---- ANSWER ----
// An empty array with no initial value = TypeError, since the accumulator cannot be created.
