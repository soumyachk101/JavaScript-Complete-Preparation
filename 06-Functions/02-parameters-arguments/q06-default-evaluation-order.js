/* =============================================================
   06-Functions / 02-parameters-arguments / Q06
   ============================================================= */

// ---- QUESTION ----
// Can a later default parameter use an earlier parameter, and what happens if
// an earlier default tries to use a later one?

// ---- EXPLANATION ----
// Parameters are evaluated one by one, left to right, so a later parameter's
// default can use an earlier parameter.
// But doing the reverse -- an earlier parameter's default using a later
// parameter -- throws a ReferenceError, because at that point the later
// parameter is still in its TDZ (temporal dead zone), not yet initialized.
// Common bug: writing the order backwards in the signature and getting confused
// by "Cannot access 'X' before initialization" at runtime.

// ---- CODE ----
// RIGHT -> later default uses an earlier parameter
function buildInvoice(basePrice, taxRate = 0.18, totalPrice = basePrice + basePrice * taxRate) {
  console.log("basePrice:", basePrice, "| taxRate:", taxRate, "| totalPrice:", totalPrice);
  return totalPrice;
}

buildInvoice(1000);
buildInvoice(1000, 0.05);
buildInvoice(1000, 0.18, 9999); // explicit value wins over the default

// Defaults can even call a function that uses an earlier parameter
function makeSlug(titleText, slugText = titleText.toLowerCase().split(" ").join("-")) {
  console.log("titleText:", titleText, "| slugText:", slugText);
}
makeSlug("Learn JavaScript Functions");

// WRONG -> earlier default reads a later parameter (TDZ ReferenceError)
function brokenOrder(totalPrice = basePrice * 2, basePrice = 100) {
  return totalPrice;
}
try {
  brokenOrder();
} catch (error) {
  console.log("Caught error:", error.message);
}

// ---- OUTPUT ----
// basePrice: 1000 | taxRate: 0.18 | totalPrice: 1180
// basePrice: 1000 | taxRate: 0.05 | totalPrice: 1050
// basePrice: 1000 | taxRate: 0.18 | totalPrice: 9999
// titleText: Learn JavaScript Functions | slugText: learn-javascript-functions
// Caught error: Cannot access 'basePrice' before initialization

// ---- ANSWER ----
// Parameters are evaluated left-to-right, so a later default can use an earlier parameter.
// Doing it the other way causes a TDZ ReferenceError -- the order must be correct.
