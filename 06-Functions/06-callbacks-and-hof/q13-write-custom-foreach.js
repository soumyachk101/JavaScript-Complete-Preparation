/* =============================================================
   06-Functions / 06-callbacks-and-hof / Q13
   ============================================================= */

// ---- QUESTION ----
// How do you write your own version of forEach that calls a callback with element, index and the whole array?

// ---- BEKKHA (Bangla) ----
// forEach nijer hate banale bojha jay eta sudhu ekta for loop + callback call.
// Protita step e callback ke (element, index, wholeArray) tinta pathate hoy.
// forEach kono value return kore na - tai amader version o undefined return korbe.
// Common bug: callback er return value collect korar chesta kora - oita map er kaj.
// Aro ekta bug: index bhule na pathano, tokhon callback e index undefined ase.

// ---- CODE ----
function customForEach(inputArray, callbackFunction) {
  for (let currentIndex = 0; currentIndex < inputArray.length; currentIndex += 1) {
    callbackFunction(inputArray[currentIndex], currentIndex, inputArray);
  }
  // forEach returns nothing on purpose
}

const cityList = ["Dhaka", "Kolkata", "Delhi"];

customForEach(cityList, function showCity(cityName, cityIndex) {
  console.log("index " + cityIndex + " city " + cityName);
});

let totalCharacterCount = 0;
customForEach(cityList, (cityName) => {
  totalCharacterCount += cityName.length;
});
console.log("totalCharacterCount:", totalCharacterCount);

console.log("customForEach return value:", customForEach(cityList, () => 123));

// third argument really is the whole array
customForEach([10, 20, 30], (numberValue, numberIndex, wholeArray) => {
  console.log("value " + numberValue + " out of array length " + wholeArray.length);
});

// compare with the built-in one
const builtInLog = [];
cityList.forEach((cityName, cityIndex) => builtInLog.push(cityIndex + ":" + cityName));
console.log("built-in forEach produced:", builtInLog.join(" | "));

// ---- OUTPUT ----
// __OUTPUT__

// ---- UTTOR (short answer) ----
// customForEach = for loop + callback(element, index, array), return undefined.
// Value chaile forEach na, map lagbe.
