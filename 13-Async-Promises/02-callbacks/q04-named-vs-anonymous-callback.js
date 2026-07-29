/* =============================================================
   13-Async-Promises / 02-callbacks / Q04
   ============================================================= */

// ---- QUESTION ----
// What is the practical difference between an anonymous callback, a named
// function expression and an arrow function used as a callback?

// ---- EXPLANATION ----
// All three produce a function value, so all three work as callbacks.
// A named function expression gives the function a real `name`, which shows up
// in stack traces and makes debugging much easier.
// Arrow functions are short but inherit `this` from the surrounding scope.
// The trap: fully anonymous callbacks appear as empty or inferred names in
// stack traces, which makes production errors hard to locate.

// ---- CODE ----
function inspectCallback(labelText, callbackFunction) {
  console.log(labelText, "| name:", JSON.stringify(callbackFunction.name), "| result:", callbackFunction(4));
}

const anonymousDouble = function (inputNumber) {
  return inputNumber * 2;
};

const namedDouble = function doubleTheNumber(inputNumber) {
  return inputNumber * 2;
};

const arrowDouble = (inputNumber) => inputNumber * 2;

inspectCallback("anonymous expression", anonymousDouble);
inspectCallback("named expression   ", namedDouble);
inspectCallback("arrow function     ", arrowDouble);
inspectCallback("inline anonymous   ", function (inputNumber) {
  return inputNumber * 2;
});

console.log("--- stack frame names ---");
function runAndShowFrame(callbackFunction) {
  try {
    callbackFunction();
  } catch (thrownError) {
    const firstFrame = thrownError.stack.split("\n")[1].trim().split(" ")[1];
    console.log("first frame ->", firstFrame);
  }
}

runAndShowFrame(function failingNamedCallback() {
  throw new Error("boom");
});

// ---- OUTPUT ----
// anonymous expression | name: "anonymousDouble" | result: 8
// named expression    | name: "doubleTheNumber" | result: 8
// arrow function      | name: "arrowDouble" | result: 8
// inline anonymous    | name: "" | result: 8
// --- stack frame names ---
// first frame -> failingNamedCallback

// ---- ANSWER ----
// They behave the same as callbacks, but named function expressions produce
// readable stack traces while arrows also change what `this` means.
