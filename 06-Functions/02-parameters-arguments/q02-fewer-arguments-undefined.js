/* =============================================================
   06-Functions / 02-parameters-arguments / Q02
   ============================================================= */

// ---- QUESTION ----
// What happens when you call a function with fewer arguments than it declares?

// ---- BEKKHA (Bangla) ----
// JavaScript e function call korar somoy argument count match kora badhyotamulok noy.
// Jei parameter er jonno argument dao nai, seta automatic undefined hoye jay --
// kono error hoy na, ekdom chup chap.
// Common bug: undefined diye math korle NaN ase, ar undefined er property porte
// gele "Cannot read properties of undefined" TypeError ase.
// Tai always check koro ba default parameter use koro.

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

// ---- UTTOR (short answer) ----
// Kom argument dile baki parameter gulo undefined hoye jay, error hoy na.
// Undefined niye kaj korle NaN ba TypeError ase, tai default value dao.
