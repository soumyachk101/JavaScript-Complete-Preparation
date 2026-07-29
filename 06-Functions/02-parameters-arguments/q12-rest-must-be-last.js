/* =============================================================
   06-Functions / 02-parameters-arguments / Q12
   ============================================================= */

// ---- QUESTION ----
// Why must a rest parameter be the last parameter, and what error do you get
// if it is not?

// ---- EXPLANATION ----
// A rest parameter means "all the remaining arguments", so nothing can come
// after it -- the engine wouldn't know where the rest should end.
// Writing it wrong causes a SyntaxError, meaning the file doesn't even parse,
// so a normal try/catch can't catch it. Here it's demonstrated at runtime
// using new Function(...).
// More rules: a rest parameter cannot have a default value, and a trailing
// comma after it is also not allowed.
// Common bug: writing (...items, taxRate) in a signature and crashing the whole file.

// ---- CODE ----
// RIGHT -> rest is last
function buildOrder(customerName, taxRate, ...itemPrices) {
  const subTotal = itemPrices.reduce(function (sum, price) { return sum + price; }, 0);
  console.log(customerName, "-> subTotal:", subTotal, "| grandTotal:", subTotal + subTotal * taxRate);
}
buildOrder("Soumya", 0.1, 100, 200, 300);

// WRONG -> rest before another parameter (SyntaxError, shown via Function constructor)
try {
  const brokenFunction = new Function("customerName", "...itemPrices", "taxRate", "return 0;");
  brokenFunction();
} catch (error) {
  console.log("Caught 1:", error.name, "-", error.message);
}

// WRONG -> rest parameter with a default value
try {
  const restWithDefault = new Function("...itemPrices = []", "return itemPrices;");
  restWithDefault();
} catch (error) {
  console.log("Caught 2:", error.name, "-", error.message);
}

// WRONG -> trailing comma after a rest parameter
try {
  const restTrailingComma = new Function("customerName", "...itemPrices,", "return itemPrices;");
  restTrailingComma();
} catch (error) {
  console.log("Caught 3:", error.name, "-", error.message);
}

// ---- OUTPUT ----
// Soumya -> subTotal: 600 | grandTotal: 660
// Caught 1: SyntaxError - Rest parameter must be last formal parameter
// Caught 2: SyntaxError - Rest parameter may not have a default initializer
// Caught 3: SyntaxError - Rest parameter must be last formal parameter

// ---- ANSWER ----
// A rest parameter must always be written last, nothing can follow it.
// Giving it a default value or a trailing comma causes a SyntaxError.
