/* =============================================================
   03-Operators / 01-arithmetic / Q16
   ============================================================= */

// ---- QUESTION ----
// How does one NaN ruin an entire calculation, and how do you catch it early?

// ---- EXPLANATION ----
// NaN is contagious: any arithmetic involving NaN produces NaN, so a single bad
// value silently poisons every total downstream.
// NaN appears from failed conversions - Number("abc"), undefined * 2, a missing
// object property - not only from illegal math.
// It is also the only value not equal to itself, so "total === total" is false
// when something went wrong.
// Validate inputs with Number.isFinite before the math, not after.

// ---- CODE ----
console.log("NaN + 1        :", NaN + 1);
console.log("NaN * 0        :", NaN * 0);
console.log('Number("abc")  :', Number("abc"));
console.log("undefined * 2  :", undefined * 2);
console.log("NaN === NaN    :", NaN === NaN);

// One bad row poisons the whole sum.
const cartItems = [
  { itemName: "keyboard", price: 40 },
  { itemName: "mouse", price: "twenty" },
  { itemName: "monitor", price: 150 },
];

const naiveTotal = cartItems.reduce((runningTotal, item) => runningTotal + Number(item.price), 0);
console.log("naive total    :", naiveTotal);

// Right way: reject bad values before adding them.
const validItems = cartItems.filter((item) => Number.isFinite(Number(item.price)));
const rejectedItems = cartItems.filter((item) => !Number.isFinite(Number(item.price)));
const safeTotal = validItems.reduce((runningTotal, item) => runningTotal + Number(item.price), 0);

console.log("rejected items :", rejectedItems.map((item) => item.itemName));
console.log("safe total     :", safeTotal);

// ---- OUTPUT ----
// NaN + 1        : NaN
// NaN * 0        : NaN
// Number("abc")  : NaN
// undefined * 2  : NaN
// NaN === NaN    : false
// naive total    : NaN
// rejected items : [ 'mouse' ]
// safe total     : 190

// ---- ANSWER ----
// Any operation touching NaN returns NaN, so filter inputs with
// Number.isFinite before you compute totals.
