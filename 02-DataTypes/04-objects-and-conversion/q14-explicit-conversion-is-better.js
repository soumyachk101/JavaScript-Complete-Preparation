/* =============================================================
   02-DataTypes / 04-objects-and-conversion / Q14
   ============================================================= */

// ---- QUESTION ----
// Why should you convert types explicitly instead of relying on coercion?

// ---- EXPLANATION ----
// Explicit conversion states the intent in the code, so the next reader does
// not have to remember the coercion table. It also fails visibly - Number("abc")
// gives NaN right where the bad data entered, instead of a wrong total three
// functions later.
// One extra function call buys a lot of debugging time.

// ---- CODE ----
const quantityFromForm = "3";
const priceFromForm = "250";

// Relying on coercion - one operator away from a bug:
console.log("implicit total:", quantityFromForm * priceFromForm);
console.log("implicit sum  :", quantityFromForm + priceFromForm, "<- wrong");

// Explicit - intent is obvious and failure is visible:
const quantity = Number(quantityFromForm);
const price = Number(priceFromForm);

if (!Number.isFinite(quantity) || !Number.isFinite(price)) {
  console.log("bad input caught early");
} else {
  console.log("explicit total:", quantity * price);
  console.log("explicit sum  :", quantity + price);
}

// ---- OUTPUT ----
// implicit total: 750
// implicit sum  : 3250 <- wrong
// explicit total: 750
// explicit sum  : 253

// ---- ANSWER ----
// It documents intent and surfaces bad data at the boundary instead of
// producing a wrong result later.
