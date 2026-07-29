/* =============================================================
   09-Objects / 02-methods-and-this / Q14
   ============================================================= */

// ---- QUESTION ----
// What error do you get if one method in a chain forgets to return this?

// ---- EXPLANATION ----
// If a method doesn't return anything, it gives undefined, and calling
// undefined.nextMethod() throws TypeError: nextMethod is not a function.
// Forgetting to return in the MIDDLE of a chain breaks the whole chain.
// The error message shows the next method's name, but the actual bug is in
// the method BEFORE it.

// ---- CODE ----
const counterTool = {
  currentValue: 0,
  increaseBy(amount) {
    this.currentValue += amount;
    return this;
  },
  resetValue() {
    this.currentValue = 0;
    // return this; -- intentionally forgotten
  },
  showValue() {
    return this.currentValue;
  },
};

console.log("correct chain =", counterTool.increaseBy(5).increaseBy(3).showValue());

try {
  counterTool.resetValue().showValue();
} catch (chainError) {
  console.log("error type =", chainError.constructor.name);
  console.log("message =", chainError.message);
}

// ---- OUTPUT ----
// correct chain = 8
// error type = TypeError
// message = Cannot read properties of undefined (reading 'showValue')

// ---- ANSWER ----
// Forgetting to return gives undefined, and calling the next method on it throws a TypeError.
