/* =============================================================
   06-Functions / 04-scope-and-closure / Q16
   ============================================================= */

// ---- QUESTION ----
// How does changing var to let in a for loop fix the closure bug where every callback saw the last value?

// ---- EXPLANATION ----
// Writing a loop with let makes JavaScript create a SEPARATE binding for each iteration.
// So each closure holds onto its own iteration's variable, everyone gets a different value.
// This is a special behavior of let specifically in for loops - the engine creates a per-iteration copy.
// Common bug: only using let in the loop head is enough, but if a var copy is
// made inside, the same problem returns.
// Simplest rule: always use let in loops, no need for an IIFE or bind at all.

// ---- CODE ----
const letCallbackList = [];

for (let loopIndex = 0; loopIndex < 3; loopIndex++) {
  letCallbackList.push(function reportIndex() {
    return loopIndex;
  });
}

console.log("callback 0 returns ->", letCallbackList[0]());
console.log("callback 1 returns ->", letCallbackList[1]());
console.log("callback 2 returns ->", letCallbackList[2]());

const productNameList = ["Laptop", "Phone", "Tablet"];
const fixedPrinterList = [];

for (let productIndex = 0; productIndex < productNameList.length; productIndex++) {
  fixedPrinterList.push(function printProduct() {
    return productIndex + " -> " + productNameList[productIndex];
  });
}

console.log("fixed printer 0 ->", fixedPrinterList[0]());
console.log("fixed printer 1 ->", fixedPrinterList[1]());
console.log("fixed printer 2 ->", fixedPrinterList[2]());

const forOfCallbackList = [];
for (const productName of productNameList) {
  forOfCallbackList.push(function reportName() {
    return productName;
  });
}
console.log("for-of closure 0 ->", forOfCallbackList[0]());
console.log("for-of closure 2 ->", forOfCallbackList[2]());

// ---- OUTPUT ----
// callback 0 returns -> 0
// callback 1 returns -> 1
// callback 2 returns -> 2
// fixed printer 0 -> 0 -> Laptop
// fixed printer 1 -> 1 -> Phone
// fixed printer 2 -> 2 -> Tablet
// for-of closure 0 -> Laptop
// for-of closure 2 -> Tablet

// ---- ANSWER ----
// let creates a new binding for each iteration, so every closure holds onto its own value - bug fixed.
