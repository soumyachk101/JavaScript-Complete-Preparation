// Helper CommonJS module (.cjs) used to contrast require() with import().

let callCount = 0;

function subtractNumbers(firstNumber, secondNumber) {
  callCount = callCount + 1;
  return firstNumber - secondNumber;
}

function getCallCount() {
  return callCount;
}

module.exports = { subtractNumbers, getCallCount, moduleSystem: "CommonJS" };
