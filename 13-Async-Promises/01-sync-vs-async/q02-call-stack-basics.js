/* =============================================================
   13-Async-Promises / 01-sync-vs-async / Q02
   ============================================================= */

// ---- QUESTION ----
// What is the call stack and how does it keep track of function calls?

// ---- EXPLANATION ----
// The call stack is the engine's to-do pile of function calls. Calling a
// function pushes a frame on top; returning pops that frame off. The function
// on top is the one currently running, and control returns to the frame below
// it. Because there is only one stack, a called function must finish before
// the caller can continue. The trap is expecting the caller to resume early.

// ---- CODE ----
let currentDepth = 0;

function pushFrame(functionName) {
  currentDepth += 1;
  console.log("push " + functionName + " -> depth " + currentDepth);
}

function popFrame(functionName) {
  currentDepth -= 1;
  console.log("pop  " + functionName + " -> depth " + currentDepth);
}

function multiplyByTwo(inputNumber) {
  pushFrame("multiplyByTwo");
  const doubledValue = inputNumber * 2;
  popFrame("multiplyByTwo");
  return doubledValue;
}

function addTen(inputNumber) {
  pushFrame("addTen");
  const increasedValue = multiplyByTwo(inputNumber) + 10;
  popFrame("addTen");
  return increasedValue;
}

function runCalculation(startValue) {
  pushFrame("runCalculation");
  const finalValue = addTen(startValue);
  popFrame("runCalculation");
  return finalValue;
}

console.log("result:", runCalculation(5));
console.log("stack depth at the end:", currentDepth);

// ---- OUTPUT ----
// push runCalculation -> depth 1
// push addTen -> depth 2
// push multiplyByTwo -> depth 3
// pop  multiplyByTwo -> depth 2
// pop  addTen -> depth 1
// pop  runCalculation -> depth 0
// result: 20
// stack depth at the end: 0

// ---- ANSWER ----
// The call stack pushes a frame for every call and pops it on return, so the
// engine always knows which function is running and where to go back to.
