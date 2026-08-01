/* =============================================================
   15-Classes-OOP / 03-methods-and-this / Q16
   ============================================================= */

// ---- QUESTION ----
// What happens when you pass an instance method straight into Array.map()?

// ---- EXPLANATION ----
// map() calls the callback as a plain function, the same as setTimeout does,
// so a method reference loses its receiver again.
// The fix is the same family of fixes as before: wrap it in an arrow, or use
// .bind(instance), or pass an arrow class field instead of the plain method.
// The trap is assuming array callbacks are special -> they follow the exact
// same "how it's called decides this" rule as everything else.

// ---- CODE ----
class PriceFormatter {
  constructor(currencySymbol) {
    this.currencySymbol = currencySymbol;
  }

  format(amount) {
    return `${this.currencySymbol}${amount}`;
  }
}

const rupeeFormatter = new PriceFormatter("Rs ");
const prices = [100, 250, 999];

try {
  prices.map(rupeeFormatter.format);
} catch (error) {
  console.log("passing the bare method into map() throws:", error.constructor.name);
}

const fixedWithArrow = prices.map((amount) => rupeeFormatter.format(amount));
console.log("fixed with an arrow wrapper:", fixedWithArrow);

const fixedWithBind = prices.map(rupeeFormatter.format.bind(rupeeFormatter));
console.log("fixed with .bind():", fixedWithBind);

// ---- OUTPUT ----
// passing the bare method into map() throws: TypeError
// fixed with an arrow wrapper: [ 'Rs 100', 'Rs 250', 'Rs 999' ]
// fixed with .bind(): [ 'Rs 100', 'Rs 250', 'Rs 999' ]

// ---- ANSWER ----
// Array callbacks call the function plainly too, so a bare method reference
// loses `this` there just like it does with setTimeout; wrap it or bind it.
