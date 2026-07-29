/* =============================================================
   06-Functions / 06-callbacks-and-hof / Q14
   ============================================================= */

// ---- QUESTION ----
// How do you implement your own map, and how is it different from forEach?

// ---- BEKKHA (Bangla) ----
// map = forEach er moto loop, kintu protita callback er return value notun array te jomay.
// Original array change hoy na - map sob somoy same length er notun array dey.
// Keno dorkar: data transform korte, jemon price list theke price-with-tax list banate.
// Common bug: callback e return likhte bhule jaoa - tokhon puro array [undefined, undefined] hoy.
// Arrow function e curly brace dile return likhtei hobe, brace na dile implicit return.

// ---- CODE ----
function customMap(inputArray, callbackFunction) {
  const resultArray = [];
  for (let currentIndex = 0; currentIndex < inputArray.length; currentIndex += 1) {
    resultArray.push(callbackFunction(inputArray[currentIndex], currentIndex, inputArray));
  }
  return resultArray;
}

const priceList = [100, 200, 350];

const priceWithTaxList = customMap(priceList, (singlePrice) => singlePrice * 1.1);
console.log("priceWithTaxList:", priceWithTaxList);
console.log("original priceList is untouched:", priceList);

const labelList = customMap(["pen", "book"], (itemName, itemIndex) => (itemIndex + 1) + "-" + itemName);
console.log("labelList:", labelList);

// the missing-return bug
const brokenMap = customMap(priceList, (singlePrice) => {
  singlePrice * 2; // no return here
});
console.log("map without return gives:", brokenMap);

const fixedMap = customMap(priceList, (singlePrice) => {
  return singlePrice * 2;
});
console.log("map with return gives:", fixedMap);

console.log("built-in map matches ours:", JSON.stringify(priceList.map((p) => p * 2)) === JSON.stringify(fixedMap));

// ---- OUTPUT ----
// __OUTPUT__

// ---- UTTOR (short answer) ----
// map protita callback return value niye same length er notun array banay.
// return bhule gele puro array undefined hoye jay.
