/* =============================================================
   06-Functions / 04-scope-and-closure / Q17
   ============================================================= */

// ---- QUESTION ----
// How did developers fix the var loop closure bug using an IIFE before let existed?

// ---- EXPLANATION ----
// An IIFE (Immediately Invoked Function Expression) creates a new function scope for each iteration.
// Passing the current index as an argument creates a copy in that scope, and the closure holds onto that copy.
// So every callback gets its own value, even with var.
// Common bug: forgetting to pass the index as a parameter to the IIFE - then
// the shared var is used again, and the fix doesn't work.
// Nowadays using let is much cleaner, the IIFE trick is mostly needed to understand old code.

// ---- CODE ----
const iifeCallbackList = [];

for (var loopIndex = 0; loopIndex < 3; loopIndex++) {
  (function (capturedIndex) {
    iifeCallbackList.push(function reportIndex() {
      return capturedIndex;
    });
  })(loopIndex);
}

console.log("iife callback 0 ->", iifeCallbackList[0]());
console.log("iife callback 1 ->", iifeCallbackList[1]());
console.log("iife callback 2 ->", iifeCallbackList[2]());

const wrongIifeCallbackList = [];

for (var wrongIndex = 0; wrongIndex < 3; wrongIndex++) {
  (function () {
    wrongIifeCallbackList.push(function reportIndex() {
      return wrongIndex;
    });
  })();
}

console.log("forgot to pass the argument ->", wrongIifeCallbackList[0](), wrongIifeCallbackList[1]());

const userNameList = ["Soumya", "Rahul", "Priya"];
const iifeGreeterList = [];

for (var userIndex = 0; userIndex < userNameList.length; userIndex++) {
  (function (capturedName) {
    iifeGreeterList.push(function greet() {
      return "Hello, " + capturedName;
    });
  })(userNameList[userIndex]);
}

console.log("iife greeter 0 ->", iifeGreeterList[0]());
console.log("iife greeter 2 ->", iifeGreeterList[2]());

// ---- OUTPUT ----
// iife callback 0 -> 0
// iife callback 1 -> 1
// iife callback 2 -> 2
// forgot to pass the argument -> 3 3
// iife greeter 0 -> Hello, Soumya
// iife greeter 2 -> Hello, Priya

// ---- ANSWER ----
// An IIFE creates a new scope per iteration, keeping a copy of the index, so a closure holds the correct value even with var.
// Forgetting to pass the argument means the fix doesn't work.
