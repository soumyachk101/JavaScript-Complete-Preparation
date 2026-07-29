/* =============================================================
   06-Functions / 02-parameters-arguments / Q22
   ============================================================= */

// ---- QUESTION ----
// Which array and object operations inside a function actually mutate the
// caller's data?

// ---- EXPLANATION ----
// Setting a property on the parameter, deleting one, or calling a mutating
// array method like push/pop/splice/sort/reverse -- all of these change the
// caller's original data.
// But map/filter/slice/concat return a new array, leaving the original untouched.
// Common bug: sort() and reverse() are in-place -- trying to make a "sorted
// copy" but permanently mutating the actual list, then seeing the wrong order in the UI.
// Fix: copy first ([...list]) then sort, or use toSorted().

// ---- CODE ----
const orderTotals = [30, 10, 20];

function sortWrong(numberList) {
  return numberList.sort(function (first, second) { return first - second; });
}
console.log("before sortWrong:", orderTotals);
console.log("sortWrong returned:", sortWrong(orderTotals));
console.log("after sortWrong:", orderTotals, "(ORIGINAL got mutated)");

const scoreList = [30, 10, 20];
function sortRight(numberList) {
  return [...numberList].sort(function (first, second) { return first - second; });
}
console.log("before sortRight:", scoreList);
console.log("sortRight returned:", sortRight(scoreList));
console.log("after sortRight:", scoreList, "(original safe)");

// Object property mutation and delete also reach the caller
const userSettings = { themeName: "light", fontScale: 1, betaFlag: true };
function applyDarkMode(settingsParam) {
  settingsParam.themeName = "dark";
  delete settingsParam.betaFlag;
}
applyDarkMode(userSettings);
console.log("userSettings after applyDarkMode:", userSettings);

// Non-mutating methods leave the caller alone
const priceList = [100, 200, 300];
function doublePrices(numberList) {
  return numberList.map(function (onePrice) { return onePrice * 2; });
}
console.log("doublePrices returned:", doublePrices(priceList));
console.log("priceList after doublePrices:", priceList, "(untouched)");

// Nested objects are shared too, even one level deep
const orderRecord = { orderId: 7, customer: { cityName: "Kolkata" } };
function moveCustomer(orderParam) {
  orderParam.customer.cityName = "Pune";
}
moveCustomer(orderRecord);
console.log("orderRecord after moveCustomer:", JSON.stringify(orderRecord));

// ---- OUTPUT ----
// before sortWrong: [ 30, 10, 20 ]
// sortWrong returned: [ 10, 20, 30 ]
// after sortWrong: [ 10, 20, 30 ] (ORIGINAL got mutated)
// before sortRight: [ 30, 10, 20 ]
// sortRight returned: [ 10, 20, 30 ]
// after sortRight: [ 30, 10, 20 ] (original safe)
// userSettings after applyDarkMode: { themeName: 'dark', fontScale: 1 }
// doublePrices returned: [ 200, 400, 600 ]
// priceList after doublePrices: [ 100, 200, 300 ] (untouched)
// orderRecord after moveCustomer: {"orderId":7,"customer":{"cityName":"Pune"}}

// ---- ANSWER ----
// push/splice/sort/reverse, setting or deleting a property -- all of these mutate the caller's original data.
// map/filter/slice return new values, so the original stays safe.
