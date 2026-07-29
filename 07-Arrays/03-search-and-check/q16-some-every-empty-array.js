/* =============================================================
   07-Arrays / 03-search-and-check / Q16
   ============================================================= */

// ---- QUESTION ----
// Run some() and every() on an empty array with the same predicate and explain why
// some() returns false while every() returns true.

// ---- EXPLANATION ----
// some() on an empty array is always false, since there's nothing that "passes at least once".
// But every() is always true - this is called vacuous truth.
// In logic, "all elements are X" means "there's no element that is not X" - if that's vacuously true, it's true.
// On an empty array, no counter-example can be found, so every() is forced to say true.
// Trap: every(item => item.paid) on an empty cart returns true, making the order look "valid"!
// Solution: check list.length > 0 first, then use every().

// ---- CODE ----
const emptyOrderList = [];
const filledOrderList = [{ isPaid: true }, { isPaid: true }];

console.log("Step 1 - empty list length:", emptyOrderList.length);
console.log("Step 2 - empty.some(isPaid):", emptyOrderList.some((order) => order.isPaid));
console.log("Step 3 - empty.every(isPaid):", emptyOrderList.every((order) => order.isPaid));

console.log("Step 4 - empty.some(always false):", emptyOrderList.some(() => false));
console.log("Step 5 - empty.every(always false):", emptyOrderList.every(() => false));

let predicateCallCount = 0;
emptyOrderList.every(() => {
  predicateCallCount = predicateCallCount + 1;
  return true;
});
console.log("Step 6 - predicate calls on empty array:", predicateCallCount);

console.log("Step 7 - filled.every(isPaid):", filledOrderList.every((order) => order.isPaid));

function isOrderBatchFullyPaid(orderList) {
  return orderList.length > 0 && orderList.every((order) => order.isPaid);
}
console.log("Step 8 - guarded check on empty list:", isOrderBatchFullyPaid(emptyOrderList));
console.log("Step 9 - guarded check on filled list:", isOrderBatchFullyPaid(filledOrderList));

// ---- OUTPUT ----
// Step 1 - empty list length: 0
// Step 2 - empty.some(isPaid): false
// Step 3 - empty.every(isPaid): true
// Step 4 - empty.some(always false): false
// Step 5 - empty.every(always false): true
// Step 6 - predicate calls on empty array: 0
// Step 7 - filled.every(isPaid): true
// Step 8 - guarded check on empty list: false
// Step 9 - guarded check on filled list: true

// ---- ANSWER ----
// On an empty array, some() -> false, every() -> true (vacuous truth), and the predicate never runs.
// So before validating with every(), separately check whether the array is empty.
