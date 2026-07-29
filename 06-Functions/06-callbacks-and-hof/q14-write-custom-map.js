/* =============================================================
   06-Functions / 06-callbacks-and-hof / Q14
   ============================================================= */

// ---- QUESTION ----
// How do you implement your own map, and how is it different from forEach?

// ---- EXPLANATION ----
// map is a loop like forEach, but it collects each callback's return value into a new array.
// The original array isn't changed - map always gives a new array of the same length.
// Why it's needed: to transform data, like building a price-with-tax list from a price list.
// Common bug: forgetting to write return in the callback - then the whole array becomes [undefined, undefined].
// With curly braces in an arrow function, return must be written; without braces, it's an implicit return.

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
// priceWithTaxList: [ 110.00000000000001, 220.00000000000003, 385.00000000000006 ]
// original priceList is untouched: [ 100, 200, 350 ]
// labelList: [ '1-pen', '2-book' ]
// map without return gives: [ undefined, undefined, undefined ]
// map with return gives: [ 200, 400, 700 ]
// built-in map matches ours: true

// ---- ANSWER ----
// map builds a new array of the same length from each callback's return value.
// Forgetting the return makes the whole array undefined.
