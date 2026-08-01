/* =============================================================
   03-Operators / 02-assignment / Q03
   ============================================================= */

// ---- QUESTION ----
// In "variable = expression", which side runs first?

// ---- EXPLANATION ----
// The right-hand expression is fully evaluated BEFORE anything is written to the
// variable on the left.
// That is why "counter = counter + 1" works: the old value is read first, then
// the sum is stored.
// It also means a variable can safely appear on both sides, and that function
// calls on the right happen before the assignment lands.
// The one exception to "left is untouched" is the left-hand target expression -
// things like list[getIndex()] evaluate the target reference first, then the
// right side.

// ---- CODE ----
let stepCounter = 1;
stepCounter = stepCounter + 1;
console.log("counter after self-reference:", stepCounter);

function computeShippingCost() {
  console.log("  -> computeShippingCost() ran");
  return 15;
}

console.log("before assignment");
const shippingCost = computeShippingCost();
console.log("after assignment, shippingCost =", shippingCost);

// The right side is finished before the variable changes.
let inventoryCount = 10;
inventoryCount = inventoryCount * 2 - inventoryCount;
console.log("inventoryCount:", inventoryCount);

// Order is visible when both sides have side effects.
const priceList = [1, 2, 3];
let indexTracker = 0;
function nextIndex() {
  console.log("  -> nextIndex() ran, returning", indexTracker);
  return indexTracker++;
}
priceList[nextIndex()] = nextIndex();
console.log("priceList after assignment:", priceList);

// ---- OUTPUT ----
// counter after self-reference: 2
// before assignment
//   -> computeShippingCost() ran
// after assignment, shippingCost = 15
// inventoryCount: 10
//   -> nextIndex() ran, returning 0
//   -> nextIndex() ran, returning 1
// priceList after assignment: [ 1, 2, 3 ]

// ---- ANSWER ----
// The right side is evaluated completely first, then the result is stored into
// the left-hand target.
