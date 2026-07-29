/* =============================================================
   15-Classes-OOP / 02-constructor-and-fields / Q03
   ============================================================= */

// ---- QUESTION ----
// How do default parameter values make a constructor easier to call?

// ---- EXPLANATION ----
// A default value in the parameter list is used when that argument is missing or
// explicitly undefined, so callers only pass what they care about.
// This keeps simple calls short while still allowing full control.
// The trap is that null does NOT trigger the default -> only undefined does.

// ---- CODE ----
class CoffeeOrder {
  constructor(drinkName, sizeLabel = "medium", sugarSpoons = 1) {
    this.drinkName = drinkName;
    this.sizeLabel = sizeLabel;
    this.sugarSpoons = sugarSpoons;
  }
}

const shortOrder = new CoffeeOrder("Latte");
const fullOrder = new CoffeeOrder("Espresso", "large", 0);
const nullOrder = new CoffeeOrder("Mocha", null);

console.log("short order:", shortOrder.drinkName, shortOrder.sizeLabel, shortOrder.sugarSpoons);
console.log("full order:", fullOrder.drinkName, fullOrder.sizeLabel, fullOrder.sugarSpoons);
console.log("null did not trigger the default:", nullOrder.sizeLabel);

// ---- OUTPUT ----
// short order: Latte medium 1
// full order: Espresso large 0
// null did not trigger the default: null

// ---- ANSWER ----
// Defaults fill in missing or undefined arguments, but null is treated as a real
// value and overrides the default.
