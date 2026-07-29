/* =============================================================
   06-Functions / 06-callbacks-and-hof / Q20
   ============================================================= */

// ---- QUESTION ----
// How do you write a generic curry helper that can curry any function automatically using fn.length?

// ---- BEKKHA (Bangla) ----
// Generic curry helper original function er fn.length (kotogulo declared parameter) dekhe
// bujhe ney kotogulo argument dorkar. Joto khon poryonto joma argument kom, totokhon
// notun function return kore; joma hoye gele asol function call kore.
// Keno dorkar: hate hate curry likhte hoy na, ek helper e sob function curry hoye jay.
// Common bug: rest parameter ba default parameter thakle fn.length thik ase na -
// (...args) => {} er length 0, tai curry sathe sathe call kore fele.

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
// __OUTPUT__

// ---- UTTOR (short answer) ----
// curry helper fn.length dekhe argument gone, joma na hole notun function dey.
// Rest/default parameter e fn.length bhul dey, tai sabdhan.
