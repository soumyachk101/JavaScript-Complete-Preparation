/* =============================================================
   06-Functions / 08-practice-problems / Q19
   ============================================================= */

// ---- QUESTION ----
// Write a wrapper that counts how many times the wrapped function was called,
// and also write a function that counts its own calls using a property on itself.

// ---- EXPLANATION ----
// A function is also an object in JavaScript, so properties can be set on it -- `countedFunction.callCount = 0`.
// In the wrapper version, the counter is a property of the function, so it can
// be read from outside; keeping it in a closure would hide it.
// Common bug: putting a property on an arrow function and trying to access
// `this.callCount` from inside -- it won't work, access it using the
// function's own NAME instead.

// ---- CODE ----
function createCallCounter(targetFunction) {
  function countedFunction(...callArguments) {
    countedFunction.callCount = countedFunction.callCount + 1;
    return targetFunction(...callArguments);
  }
  countedFunction.callCount = 0;
  return countedFunction;
}

const addNumbers = (firstNumber, secondNumber) => firstNumber + secondNumber;
const countedAdd = createCallCounter(addNumbers);

console.log("2 + 3 ->", countedAdd(2, 3));
console.log("10 + 5 ->", countedAdd(10, 5));
console.log("call count ->", countedAdd.callCount);

function selfCountingGreet(personName) {
  selfCountingGreet.timesCalled = (selfCountingGreet.timesCalled || 0) + 1;
  return "hi " + personName + " (call #" + selfCountingGreet.timesCalled + ")";
}

console.log(selfCountingGreet("Soumya"));
console.log(selfCountingGreet("Rahim"));
console.log("timesCalled ->", selfCountingGreet.timesCalled);

// ---- OUTPUT ----
// 2 + 3 -> 5
// 10 + 5 -> 15
// call count -> 2
// hi Soumya (call #1)
// hi Rahim (call #2)
// timesCalled -> 2

// ---- ANSWER ----
// A function is also an object, so a `callCount` property can be kept on it.
// Access it from inside using its own name, not with `this`.
