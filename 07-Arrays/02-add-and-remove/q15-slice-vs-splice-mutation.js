/* =============================================================
   07-Arrays / 02-add-and-remove / Q15
   ============================================================= */

// ---- QUESTION ----
// Run slice(1, 3) and splice(1, 2) on two identical arrays and compare what happens
// to the original array in each case.

// ---- BEKKHA (Bangla) ----
// slice() = COPY kore, original safe thake, notun array return kore.
// splice() = SURGERY kore, original array-i bodle jay, remove kora item return kore.
// Ek akkhor er difference kintu behaviour puro ulta - eta interview-r favourite question.
// Mone rakhar trick: "sPLICE" e P ache = Permanently change kore.
// React ba state-r kaj-e slice safe, splice bug toiri kore jodi shared array hoy.

// ---- CODE ----
const priceListForSlice = [100, 200, 300, 400];
const priceListForSplice = [100, 200, 300, 400];

const sliceResult = priceListForSlice.slice(1, 3);
console.log("slice(1, 3) returned ->", sliceResult);
console.log("Original after slice ->", priceListForSlice);

const spliceResult = priceListForSplice.splice(1, 2);
console.log("splice(1, 2) returned ->", spliceResult);
console.log("Original after splice ->", priceListForSplice);

console.log("Did slice mutate? ->", priceListForSlice.length !== 4);
console.log("Did splice mutate? ->", priceListForSplice.length !== 4);

// ---- OUTPUT ----
// slice(1, 3) returned -> [ 200, 300 ]
// Original after slice -> [ 100, 200, 300, 400 ]
// splice(1, 2) returned -> [ 200, 300 ]
// Original after splice -> [ 100, 400 ]
// Did slice mutate? -> false
// Did splice mutate? -> true

// ---- UTTOR (short answer) ----
// slice copy kore original ke bachay, splice original ke permanently bodle dey.
// Duitar return value ekoi rokom dekhale-o side effect puro alada.
