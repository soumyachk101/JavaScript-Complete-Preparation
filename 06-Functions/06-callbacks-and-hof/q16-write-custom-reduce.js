/* =============================================================
   06-Functions / 06-callbacks-and-hof / Q16
   ============================================================= */

// ---- QUESTION ----
// How do you implement your own reduce with an accumulator, and what happens when the initial value is missing?

// ---- EXPLANATION ----
// reduce brings the whole array down to a single value - the callback receives (accumulator, element, index, array).
// Whatever the callback returns at each step becomes the accumulator for the next step.
// If an initial value is given, the loop starts from 0; otherwise, it takes
// the first element as the accumulator and starts from index 1.
// Common bug: not returning from the callback - then the accumulator becomes undefined and everything becomes NaN.
// Another bug: calling reduce on an empty array without an initial value throws a TypeError.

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
// acc 0 + current 10 = 10
// acc 10 + current 20 = 30
// acc 30 + current 30 = 60
// acc 60 + current 40 = 100
// totalSum: 100
// without initial value: 100
// largest number: 40
// joined text: a-b-c
// caught error: Reduce of empty array with no initial value

// ---- ANSWER ----
// reduce carries an accumulator, bringing the array down to a single value.
// Without an initial value, the first element becomes the accumulator, and an empty array throws an error.
