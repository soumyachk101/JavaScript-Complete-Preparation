/* =============================================================
   06-Functions / 08-practice-problems / Q28
   ============================================================= */

// ---- QUESTION ----
// Write a generic curry helper, and show how partial application differs from currying.

// ---- EXPLANATION ----
// Currying turns a function of N arguments into a chain that accepts them one or a few at a time.
// The helper compares the arguments collected so far against fn.length and only calls once it has enough.
// Partial application is simpler: it fixes some arguments now and calls the function on the next call.
// WHY: both let you build a specialised function once and reuse it, instead of repeating the same argument.
// Common trap: currying a function that uses rest parameters - its length is 0, so it fires immediately.

// ---- CODE ----
function curry(originalFunction) {
  return function collectArguments(...collectedSoFar) {
    if (collectedSoFar.length >= originalFunction.length) {
      return originalFunction(...collectedSoFar);
    }
    return (...nextArguments) => collectArguments(...collectedSoFar, ...nextArguments);
  };
}

function addThreeNumbers(firstNumber, secondNumber, thirdNumber) {
  return firstNumber + secondNumber + thirdNumber;
}

const curriedAdd = curry(addThreeNumbers);
console.log("all at once ->", curriedAdd(1, 2, 3));
console.log("one by one ->", curriedAdd(1)(2)(3));
console.log("two then one ->", curriedAdd(1, 2)(3));

function partial(originalFunction, ...fixedArguments) {
  return (...remainingArguments) => originalFunction(...fixedArguments, ...remainingArguments);
}

function buildEndpoint(baseUrl, apiVersion, resourceName) {
  return baseUrl + "/" + apiVersion + "/" + resourceName;
}

const versionOneEndpoint = partial(buildEndpoint, "https://api.example.com", "v1");
console.log("users ->", versionOneEndpoint("users"));
console.log("orders ->", versionOneEndpoint("orders"));

console.log("partial needs the rest in one call, curry does not ->",
  typeof curry(buildEndpoint)("https://api.example.com"), typeof versionOneEndpoint);

function restStyleAdd(...numberList) {
  return numberList.reduce((total, value) => total + value, 0);
}
console.log("rest parameters make length 0 ->", restStyleAdd.length);
console.log("so currying it runs immediately ->", curry(restStyleAdd)(1, 2, 3));

// ---- OUTPUT ----
// all at once -> 6
// one by one -> 6
// two then one -> 6
// users -> https://api.example.com/v1/users
// orders -> https://api.example.com/v1/orders
// partial needs the rest in one call, curry does not -> function function
// rest parameters make length 0 -> 0
// so currying it runs immediately -> 6

// ---- ANSWER ----
// curry collects arguments until it has fn.length of them, then calls the original function.
// Partial application only pre-fills some arguments and calls through on the very next invocation.
