/* =============================================================
   02-DataTypes / 02-numbers / Q19
   ============================================================= */

// ---- QUESTION ----
// How do you format a number with thousand separators or as currency?

// ---- EXPLANATION ----
// toLocaleString() formats a number for a locale, adding the right separators
// automatically - "en-IN" produces the Indian lakh/crore grouping while
// "en-US" produces the western one.
// Pass options for currency or percentages. The result is a STRING, so format
// only at the very end of your calculations.

// ---- CODE ----
const amount = 1234567.891;

console.log("plain      :", amount);
console.log("en-US      :", amount.toLocaleString("en-US"));
console.log("en-IN      :", amount.toLocaleString("en-IN"));

const currencyText = amount.toLocaleString("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
});
console.log("as currency:", currencyText);

const percentText = (0.256).toLocaleString("en-US", { style: "percent" });
console.log("as percent :", percentText);
console.log("result type:", typeof currencyText);

// ---- OUTPUT ----
// plain      : 1234567.891
// en-US      : 1,234,567.891
// en-IN      : 12,34,567.891
// as currency: ₹12,34,567.89
// as percent : 26%
// result type: string

// ---- ANSWER ----
// toLocaleString() with a locale and options; it returns a string, so format
// last.
