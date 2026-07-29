/* =============================================================
   06-Functions / 06-callbacks-and-hof / Q20
   ============================================================= */

// ---- QUESTION ----
// How do you write a generic curry helper that can curry any function automatically using fn.length?

// ---- EXPLANATION ----
// A generic curry helper checks the original function's fn.length (number of
// declared parameters) to know how many arguments are needed.
// As long as the collected arguments are fewer, it returns a new function;
// once enough are collected, it calls the actual function.
// Why it's needed: you don't need to write currying by hand each time, one helper curries any function.
// Common bug: fn.length isn't accurate with a rest parameter or default
// parameter - (...args) => {} has length 0, so currying calls it immediately.

// ---- CODE ----
function curryFunction(originalFunction) {
  return function curriedStep(...collectedArguments) {
    if (collectedArguments.length >= originalFunction.length) {
      return originalFunction(...collectedArguments);
    }
    return function nextStep(...moreArguments) {
      return curriedStep(...collectedArguments, ...moreArguments);
    };
  };
}

function addThreeNumbers(firstNumber, secondNumber, thirdNumber) {
  return firstNumber + secondNumber + thirdNumber;
}

const curriedAddThree = curryFunction(addThreeNumbers);
console.log("all at once:", curriedAddThree(1, 2, 3));
console.log("one by one:", curriedAddThree(1)(2)(3));
console.log("two then one:", curriedAddThree(1, 2)(3));
console.log("one then two:", curriedAddThree(1)(2, 3));

function buildUrl(protocolName, hostName, pathName) {
  return protocolName + "://" + hostName + "/" + pathName;
}
const curriedBuildUrl = curryFunction(buildUrl);
const httpsUrlBuilder = curriedBuildUrl("https");
const apiUrlBuilder = httpsUrlBuilder("api.example.com");
console.log("users endpoint:", apiUrlBuilder("users"));
console.log("orders endpoint:", apiUrlBuilder("orders"));

// the fn.length trap
const restStyleAdd = (...numberList) => numberList.reduce((total, current) => total + current, 0);
console.log("restStyleAdd.length is:", restStyleAdd.length);
console.log("currying a rest function calls it immediately:", curryFunction(restStyleAdd)(1, 2, 3));

// ---- OUTPUT ----
// all at once: 6
// one by one: 6
// two then one: 6
// one then two: 6
// users endpoint: https://api.example.com/users
// orders endpoint: https://api.example.com/orders
// restStyleAdd.length is: 0
// currying a rest function calls it immediately: 6

// ---- ANSWER ----
// A curry helper counts arguments using fn.length, returning a new function until enough are collected.
// A rest/default parameter throws off fn.length, so be careful.
