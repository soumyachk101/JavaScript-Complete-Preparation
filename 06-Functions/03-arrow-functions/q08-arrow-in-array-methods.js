/* =============================================================
   06-Functions / 03-arrow-functions / Q08
   ============================================================= */

// ---- QUESTION ----
// How are arrow functions used as callbacks inside array methods like map, filter and reduce?

// ---- BEKKHA (Bangla) ----
// map/filter/reduce protita ekta callback ney, ar arrow function ekhane shobcheye poriskar.
// Ek line implicit return thakay code chotto hoy ar intention clear thake.
// filter e callback ke true/false return korte hobe, map e notun value return korte hobe.
// Common bug: filter er callback e braces diye return bhule gele shob element baad pore jay
// (undefined falsy), fole empty array ashe.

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

// ---- UTTOR (short answer) ----
// Array method er callback hishebe arrow function short ar poriskar.
// Braces use korle return likhte bhulo na, na hole filter khali array dey.
