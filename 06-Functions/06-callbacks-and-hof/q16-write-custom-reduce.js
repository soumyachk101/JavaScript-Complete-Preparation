/* =============================================================
   06-Functions / 06-callbacks-and-hof / Q16
   ============================================================= */

// ---- QUESTION ----
// How do you implement your own reduce with an accumulator, and what happens when the initial value is missing?

// ---- BEKKHA (Bangla) ----
// reduce puro array ke ekta single value te niye ase - callback pay (accumulator, element, index, array).
// Protita step e callback ja return kore, seta e porer step er accumulator hoy.
// Initial value dile loop 0 theke shuru, na dile first element ke accumulator dhore 1 theke shuru.
// Common bug: callback e return na deoa - tokhon accumulator undefined hoye jay ar sob NaN ase.
// Aro bug: khali array te initial value chara reduce korle TypeError throw kore.

// ---- CODE ----
function customReduce(inputArray, reducerCallback, initialValue) {
  let accumulatorValue;
  let startIndex;

  if (arguments.length >= 3) {
    accumulatorValue = initialValue;
    startIndex = 0;
  } else {
    if (inputArray.length === 0) {
      throw new TypeError("Reduce of empty array with no initial value");
    }
    accumulatorValue = inputArray[0];
    startIndex = 1;
  }

  for (let currentIndex = startIndex; currentIndex < inputArray.length; currentIndex += 1) {
    accumulatorValue = reducerCallback(accumulatorValue, inputArray[currentIndex], currentIndex, inputArray);
  }
  return accumulatorValue;
}

const numberList = [10, 20, 30, 40];

const totalSum = customReduce(numberList, (accumulatedTotal, currentNumber) => {
  console.log("acc " + accumulatedTotal + " + current " + currentNumber + " = " + (accumulatedTotal + currentNumber));
  return accumulatedTotal + currentNumber;
}, 0);
console.log("totalSum:", totalSum);

console.log("without initial value:", customReduce(numberList, (acc1, cur1) => acc1 + cur1));
console.log("largest number:", customReduce(numberList, (biggestSoFar, currentNumber) => (currentNumber > biggestSoFar ? currentNumber : biggestSoFar)));
console.log("joined text:", customReduce(["a", "b", "c"], (joinedText, letterValue) => joinedText + "-" + letterValue));

try {
  customReduce([], (acc2, cur2) => acc2 + cur2);
} catch (caughtError) {
  console.log("caught error:", caughtError.message);
}

// ---- OUTPUT ----
// __OUTPUT__

// ---- UTTOR (short answer) ----
// reduce accumulator carry kore array ke ek value te namay.
// Initial value na dile first element accumulator hoy, ar khali array e error.
