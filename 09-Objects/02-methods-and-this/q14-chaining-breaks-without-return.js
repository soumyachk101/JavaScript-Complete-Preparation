/* =============================================================
   09-Objects / 02-methods-and-this / Q14
   ============================================================= */

// ---- QUESTION ----
// What error do you get if one method in a chain forgets to return this?

// ---- BEKKHA (Bangla) ----
// Return na korle sei method undefined dey, ar undefined.nextMethod() korle
// TypeError: nextMethod is not a function.
// Chain-er MAJHER kono ekta method-e return bhule gele-o puro chain bhenge jay.
// Error message-e jei method-er naam dekhabe, bug ta tar AGER method-e thake.

// ---- CODE ----
const counterTool = {
  currentValue: 0,
  increaseBy(amount) {
    this.currentValue += amount;
    return this;
  },
  resetValue() {
    this.currentValue = 0;
    // return this; -- icche kore bhola holo
  },
  showValue() {
    return this.currentValue;
  },
};

console.log("thik chain =", counterTool.increaseBy(5).increaseBy(3).showValue());

try {
  counterTool.resetValue().showValue();
} catch (chainError) {
  console.log("error type =", chainError.constructor.name);
  console.log("message =", chainError.message);
}

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// Return bhule gele undefined ashe ar porer method call-e TypeError hoy.
