/* =============================================================
   06-Functions / 02-parameters-arguments / Q02
   ============================================================= */

// ---- QUESTION ----
// What happens when you call a function with fewer arguments than it declares?

// ---- EXPLANATION ----
// In JavaScript, matching the argument count when calling a function is not mandatory.
// Whichever parameter doesn't get an argument automatically becomes undefined --
// no error, completely silent.
// Common bug: doing math with undefined gives NaN, and reading a property of
// undefined gives a "Cannot read properties of undefined" TypeError.
// So always check for it or use a default parameter.

// ---- CODE ----
function calculateTotal(itemPrice, quantity, shippingCost) {
  console.log("itemPrice:", itemPrice, "| quantity:", quantity, "| shippingCost:", shippingCost);
  return itemPrice * quantity + shippingCost;
}

// Full call -> all 3 arguments given
console.log("Full call result:", calculateTotal(100, 2, 50));

// Missing arguments -> they become undefined -> math gives NaN
console.log("Partial call result:", calculateTotal(100, 2));
console.log("Only one arg result:", calculateTotal(100));

// undefined is a real value, not an error
function showUserProfile(userName) {
  console.log("userName === undefined ?", userName === undefined);
}
showUserProfile();

// The dangerous version -> reading a property of undefined
function printCity(userAddress) {
  try {
    console.log("City:", userAddress.city);
  } catch (error) {
    console.log("Caught error:", error.message);
  }
}
printCity();

// ---- OUTPUT ----
// itemPrice: 100 | quantity: 2 | shippingCost: 50
// Full call result: 250
// itemPrice: 100 | quantity: 2 | shippingCost: undefined
// Partial call result: NaN
// itemPrice: 100 | quantity: undefined | shippingCost: undefined
// Only one arg result: NaN
// userName === undefined ? true
// Caught error: Cannot read properties of undefined (reading 'city')

// ---- ANSWER ----
// Passing fewer arguments makes the remaining parameters undefined, no error occurs.
// Working with undefined gives NaN or a TypeError, so provide a default value.
