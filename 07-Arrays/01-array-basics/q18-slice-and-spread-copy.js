/* =============================================================
   07-Arrays / 01-array-basics / Q18
   ============================================================= */

// ---- QUESTION ----
// Make a real copy of an array using slice() and another using the spread
// operator, then show that both copies are independent but only shallow.

// ---- BEKKHA (Bangla) ----
// slice() argument chara call korle puro array-er notun copy dey, ar [...list]
// spread o thik ek-i kaj kore - dutai notun array object banay.
// Tai copy-te push korle original change hoy na, ar === false ashe.
// Trap: eta shallow copy - bhitorer nested object ba array kintu shared-i thake.
// Deep copy lagle Node v22-e structuredClone() ache, seta bhitor porjonto copy kore.

// ---- CODE ----
const originalPrices = [100, 200, 300];
const sliceCopy = originalPrices.slice();
const spreadCopy = [...originalPrices];

sliceCopy.push(400);
spreadCopy.push(500);

console.log("originalPrices ->", originalPrices);
console.log("sliceCopy ->", sliceCopy);
console.log("spreadCopy ->", spreadCopy);
console.log("slice is same ref ->", originalPrices === sliceCopy);
console.log("spread is same ref ->", originalPrices === spreadCopy);

const nestedOrders = [{ totalPrice: 50 }];
const shallowCopy = [...nestedOrders];
shallowCopy[0].totalPrice = 999;
console.log("shallow shared inner ->", nestedOrders[0].totalPrice);

const deepCopy = structuredClone(nestedOrders);
deepCopy[0].totalPrice = 1;
console.log("after deep copy original ->", nestedOrders[0].totalPrice);
console.log("deepCopy value ->", deepCopy[0].totalPrice);

// ---- OUTPUT ----
// originalPrices -> [ 100, 200, 300 ]
// sliceCopy -> [ 100, 200, 300, 400 ]
// spreadCopy -> [ 100, 200, 300, 500 ]
// slice is same ref -> false
// spread is same ref -> false
// shallow shared inner -> 999
// after deep copy original -> 999
// deepCopy value -> 1

// ---- UTTOR (short answer) ----
// slice() ar [...list] dutai notun array banay, kintu shallow.
// Nested data alada korte structuredClone() lagbe.
