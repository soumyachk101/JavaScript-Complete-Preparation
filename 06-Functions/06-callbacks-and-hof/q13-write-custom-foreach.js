/* =============================================================
   06-Functions / 06-callbacks-and-hof / Q13
   ============================================================= */

// ---- QUESTION ----
// How do you write your own version of forEach that calls a callback with element, index and the whole array?

// ---- EXPLANATION ----
// Building forEach by hand shows it's just a for loop + callback call.
// At each step, the callback needs (element, index, wholeArray) passed to it.
// forEach doesn't return any value - so our version returns undefined too.
// Common bug: trying to collect the callback's return value - that's map's job.
// Another bug: forgetting to pass the index, then index is undefined in the callback.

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
// index 0 city Dhaka
// index 1 city Kolkata
// index 2 city Delhi
// totalCharacterCount: 17
// customForEach return value: undefined
// value 10 out of array length 3
// value 20 out of array length 3
// value 30 out of array length 3
// built-in forEach produced: 0:Dhaka | 1:Kolkata | 2:Delhi

// ---- ANSWER ----
// customForEach = a for loop + callback(element, index, array), returns undefined.
// If you need a value, forEach isn't right, use map.
