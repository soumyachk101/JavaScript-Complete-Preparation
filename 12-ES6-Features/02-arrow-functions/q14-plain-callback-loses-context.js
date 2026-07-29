/* =============================================================
   12-ES6-Features / 02-arrow-functions / Q14
   ============================================================= */

// ---- QUESTION ----
// When a library calls your callback with no receiver, why does a plain function
// lose this while an arrow keeps it?

// ---- EXPLANATION ----
// this is decided by how a function is called, not where it lives. A scheduler,
// event system or array method usually calls your callback as a bare function.
// A bare call gives a normal function this = undefined in strict mode, or the
// global object in sloppy mode - either way, not your object.
// An arrow ignores the call site completely and uses the this of the scope it
// was written in, so the object stays reachable.
// The trap: obj.method passed by name is already detached from obj, so it loses
// this even though it looks like a method.

// ---- CODE ----
function runCallback(callback) {
  return callback();
}

function plainCallback() {
  "use strict";
  return "plain callback this -> " + String(this);
}

const timer = {
  label: "kitchen-timer",
  startWithPlainFunction() {
    return runCallback(plainCallback);
  },
  startWithArrow() {
    return runCallback(() => "arrow callback label -> " + this.label);
  },
};

console.log(timer.startWithPlainFunction());
console.log(timer.startWithArrow());
console.log("detached method still works?", runCallback(timer.startWithArrow.bind(timer)));

// ---- OUTPUT ----
// plain callback this -> undefined
// arrow callback label -> kitchen-timer
// detached method still works? arrow callback label -> kitchen-timer

// ---- ANSWER ----
// A bare call resets a normal function's this to undefined, while an arrow keeps
// the this of its defining scope, so it survives being passed around.
