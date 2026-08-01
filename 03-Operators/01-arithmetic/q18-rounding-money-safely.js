/* =============================================================
   03-Operators / 01-arithmetic / Q18
   ============================================================= */

// ---- QUESTION ----
// How do you round and total money without losing a cent?

// ---- EXPLANATION ----
// toFixed(2) returns a STRING and rounds the already-imprecise binary value, so
// (1.005).toFixed(2) gives "1.00" instead of "1.01".
// Math.round(value * 100) / 100 is better but hits the same storage error on
// edge values.
// The reliable approach is to store money as integer cents, do all arithmetic on
// integers, and convert to a display string only at the very end.
// Format for humans with Intl.NumberFormat, never with raw string concatenation.

// ---- CODE ----
console.log("(1.005).toFixed(2)          :", (1.005).toFixed(2));
console.log("typeof (1.005).toFixed(2)   :", typeof (1.005).toFixed(2));
console.log("Math.round(1.005 * 100) / 100:", Math.round(1.005 * 100) / 100);

// Wrong way: float prices summed then rounded.
const floatPrices = [19.99, 5.01, 0.1, 0.2];
const floatTotal = floatPrices.reduce((total, price) => total + price, 0);
console.log("float total                 :", floatTotal);

// Right way: integer cents everywhere, format once at the end.
const priceInCents = [1999, 501, 10, 20];
const totalCents = priceInCents.reduce((total, cents) => total + cents, 0);
console.log("total in cents              :", totalCents);
console.log("total as number             :", totalCents / 100);

const moneyFormatter = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
console.log("formatted for display       :", moneyFormatter.format(totalCents / 100));

// Applying a percentage stays in cents until the final rounding.
const taxRatePercent = 8.5;
const taxCents = Math.round(totalCents * taxRatePercent / 100);
console.log("tax in cents                :", taxCents);
console.log("grand total                 :", moneyFormatter.format((totalCents + taxCents) / 100));

// ---- OUTPUT ----
// (1.005).toFixed(2)          : 1.00
// typeof (1.005).toFixed(2)   : string
// Math.round(1.005 * 100) / 100: 1
// float total                 : 25.3
// total in cents              : 2530
// total as number             : 25.3
// formatted for display       : $25.30
// tax in cents                : 215
// grand total                 : $27.45

// ---- ANSWER ----
// Keep money in integer cents, round once with Math.round, and format with
// Intl.NumberFormat only when displaying.
