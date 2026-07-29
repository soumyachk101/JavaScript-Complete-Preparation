/* =============================================================
   07-Arrays / 03-search-and-check / Q16
   ============================================================= */

// ---- QUESTION ----
// Run some() and every() on an empty array with the same predicate and explain why
// some() returns false while every() returns true.

// ---- BEKKHA (Bangla) ----
// Khali array-te some() sob somoy false, karon "kom pokkhe ekta pass korche" emon kichu nei.
// Kintu every() sob somoy true - eke bole vacuous truth (khali sotto).
// Logic-e "sob element X" mane "kono element ache ja X noy" - eta mithe holei true.
// Khali array-te counter-example khoje paowa jay na, tai every() true bolte badhyo.
// Trap: khali cart-e every(item => item.paid) true dey, mane order "valid" mone hoy!
// Solution: age list.length > 0 check kore tarpor every() use korte hobe.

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

// ---- UTTOR (short answer) ----
// Khali array-e some() -> false, every() -> true (vacuous truth), predicate ekbaro chole na.
// Tai every() diye validate korar age array khali kina seta alada kore check korte hobe.
