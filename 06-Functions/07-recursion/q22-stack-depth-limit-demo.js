/* =============================================================
   06-Functions / 07-recursion / Q22
   ============================================================= */

// ---- QUESTION ----
// How deep can recursion actually go before the call stack runs out, and how do you measure it safely?

// ---- EXPLANATION ----
// Every call keeps its own frame alive until it returns, and the stack that holds those frames is finite.
// You can measure the limit by recursing on purpose and catching the RangeError that ends it.
// The depth reached is not a fixed number: more parameters and locals mean bigger frames and fewer of them.
// WHY: it explains why a recursive solution that works on test data can still crash on real production data.
// Common trap: catching the error and continuing as if nothing happened - a blown stack means the work was lost.

// ---- CODE ----
function measureMaxDepth() {
  let depthReached = 0;

  function goDeeper() {
    depthReached++;
    goDeeper();
  }

  try {
    goDeeper();
  } catch (caughtError) {
    return { depthReached, errorName: caughtError.constructor.name };
  }
  return { depthReached, errorName: "none" };
}

const slimResult = measureMaxDepth();
console.log("error thrown at the limit ->", slimResult.errorName);
console.log("a small frame reached a depth over 5000 ->", slimResult.depthReached > 5000);

function measureWithHeavyFrames() {
  let depthReached = 0;

  function goDeeper(padOne, padTwo, padThree, padFour) {
    const localBuffer = [padOne, padTwo, padThree, padFour, depthReached];
    depthReached++;
    goDeeper(localBuffer[0], localBuffer[1], localBuffer[2], localBuffer[3]);
  }

  try {
    goDeeper(1, 2, 3, 4);
  } catch (caughtError) {
    return depthReached;
  }
  return depthReached;
}

const heavyDepth = measureWithHeavyFrames();
console.log("heavier frames run out sooner ->", heavyDepth < slimResult.depthReached);
console.log("the program keeps running after the RangeError is caught");

// ---- OUTPUT ----
// error thrown at the limit -> RangeError
// a small frame reached a depth over 5000 -> true
// heavier frames run out sooner -> true
// the program keeps running after the RangeError is caught

// ---- ANSWER ----
// Recursing until a RangeError is caught measures the depth, usually around ten thousand frames.
// The exact number depends on frame size, so never rely on recursion depth for unbounded input.
