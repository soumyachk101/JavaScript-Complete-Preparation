/* =============================================================
   06-Functions / 03-arrow-functions / Q08
   ============================================================= */

// ---- QUESTION ----
// How are arrow functions used as callbacks inside array methods like map, filter and reduce?

// ---- EXPLANATION ----
// map/filter/reduce each take a callback, and arrow functions are the cleanest here.
// A single-line implicit return keeps the code short and the intention clear.
// filter's callback must return true/false, map must return a new value.
// Common bug: using braces in a filter callback and forgetting the return
// causes every element to be dropped (undefined is falsy), giving an empty array.

// ---- CODE ----
const priceList = [120, 45, 300, 80, 210];

const withVat = priceList.map((singlePrice) => Math.round(singlePrice * 1.1));
const expensiveOnes = priceList.filter((singlePrice) => singlePrice >= 100);
const totalPrice = priceList.reduce((runningTotal, singlePrice) => runningTotal + singlePrice, 0);
const brokenFilter = priceList.filter((singlePrice) => {
  singlePrice >= 100;
});

console.log("original:", priceList);
console.log("with vat:", withVat);
console.log("expensive:", expensiveOnes);
console.log("total:", totalPrice);
console.log("broken filter (missing return):", brokenFilter);

// ---- OUTPUT ----
// original: [ 120, 45, 300, 80, 210 ]
// with vat: [ 132, 50, 330, 88, 231 ]
// expensive: [ 120, 300, 210 ]
// total: 755
// broken filter (missing return): []

// ---- ANSWER ----
// Arrow functions are short and clean as array method callbacks.
// If braces are used, don't forget the return, otherwise filter gives an empty array.
