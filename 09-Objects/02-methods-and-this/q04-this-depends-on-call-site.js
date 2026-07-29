/* =============================================================
   09-Objects / 02-methods-and-this / Q04
   ============================================================= */

// ---- QUESTION ----
// If the same function is attached to two different objects, what is `this` in each call?

// ---- BEKKHA (Bangla) ----
// this function-er sathe bandha thake na, call-er sathe bandha thake.
// Ek-i function duita object-e boshale, jei object diye call korbe this sei object hobe.
// Eta-i "call site decides this" rule. Ei rule bujhle baki shob this-er bug clear hoy.
// Tai function-er code dekhe this bola jay na, call-ta dekhte hoy.

// ---- CODE ----
function describeDevice() {
  return "Ami " + this.deviceName + ", price " + this.price;
}

const phoneDevice = { deviceName: "Phone", price: 20000, describe: describeDevice };
const tabletDevice = { deviceName: "Tablet", price: 30000, describe: describeDevice };

console.log(phoneDevice.describe());
console.log(tabletDevice.describe());
console.log("same function? ->", phoneDevice.describe === tabletDevice.describe);

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// this call site theke ashe, tai ek function duita object-e alada this pay.
