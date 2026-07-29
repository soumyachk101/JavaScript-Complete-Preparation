/* =============================================================
   06-Functions / 02-parameters-arguments / Q12
   ============================================================= */

// ---- QUESTION ----
// Why must a rest parameter be the last parameter, and what error do you get
// if it is not?

// ---- BEKKHA (Bangla) ----
// Rest parameter "baki jotogulo argument ache sob" mane, tai tar pore ar kono
// parameter thakte pare na -- engine bujhte parbe na kothay theme rest ses hobe.
// Bhul likhle eta SyntaxError, mane file ta parse-i hoy na, tai normal try/catch
// diye dhora jay na. Ekhane new Function(...) diye runtime e dekhano hoyeche.
// Aro rule: rest parameter e default value deoa jay na, ar rest er por trailing
// comma o allowed noy.
// Common bug: signature e (...items, taxRate) likhe pura file crash kore fela.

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

// ---- UTTOR (short answer) ----
// Rest parameter always sob seshe likhte hobe, tar pore ar kichu rakha jay na.
// Rest e default value ba trailing comma dile SyntaxError ase.
