/* =============================================================
   06-Functions / 03-arrow-functions / Q18
   ============================================================= */

// ---- QUESTION ----
// How does an arrow function that returns another arrow function create a reusable function factory with closure?

// ---- BEKKHA (Bangla) ----
// Ekta arrow function jokhon arek arrow function return kore, seta ekta function factory.
// Bhitorer arrow closure er karone baire wala parameter mone rakhe, call sesh hoyeo hariye jay na.
// Ei pattern diye ek e logic er onek config-kora version banano jay.
// Common bug: factory ke call na kore shorasori use kora -- `makeMultiplier(2)` er result ekta
// function, seta ke abar call korte hobe `(...)` diye, na hole "not a function" TypeError ashe.

// ---- CODE ----
const makeMultiplier = (multiplyBy) => (inputNumber) => inputNumber * multiplyBy;

const doubleIt = makeMultiplier(2);
const tripleIt = makeMultiplier(3);

console.log("doubleIt(25):", doubleIt(25));
console.log("tripleIt(25):", tripleIt(25));
console.log("factories are separate:", doubleIt(10), tripleIt(10));

const makePrefixer = (prefixText) => (mainText) => prefixText + mainText;
const addRupee = makePrefixer("Rs. ");
console.log("prefixed price:", addRupee("1500"));

const priceList = [10, 20, 30];
console.log("used inside map:", priceList.map(makeMultiplier(5)));

try {
  makeMultiplier(2)(3)(4);
} catch (err) {
  console.log("calling one step too far:", err.message);
}

// ---- OUTPUT ----
// doubleIt(25): 50
// tripleIt(25): 75
// factories are separate: 20 30
// prefixed price: Rs. 1500
// used inside map: [ 50, 100, 150 ]
// calling one step too far: makeMultiplier(...)(...) is not a function

// ---- UTTOR (short answer) ----
// Arrow theke arrow return korle closure diye configure-kora function factory pawa jay.
// Protita step alada bracket e call korte hobe, ek step beshi korle TypeError.
