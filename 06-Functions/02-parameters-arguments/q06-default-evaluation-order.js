/* =============================================================
   06-Functions / 02-parameters-arguments / Q06
   ============================================================= */

// ---- QUESTION ----
// Can a later default parameter use an earlier parameter, and what happens if
// an earlier default tries to use a later one?

// ---- BEKKHA (Bangla) ----
// Parameter gulo left theke right e ek ek kore evaluate hoy, tai porer parameter
// er default er moddhe ager parameter use kora jay.
// Kintu ulta korle -- ager parameter er default e porer parameter use korle --
// ReferenceError ase, karon tokhon porer parameter tar TDZ (temporal dead zone)
// er moddhe thake, ekhono initialize hoy nai.
// Common bug: signature e order ulta likhe fela ar runtime e
// "Cannot access 'X' before initialization" dekhe confuse hoye jawa.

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

// ---- UTTOR (short answer) ----
// Parameter left-to-right evaluate hoy, tai porer default ager parameter use korte pare.
// Ulta korle TDZ ReferenceError ase -- order thik rakhte hobe.
