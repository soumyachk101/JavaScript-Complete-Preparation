/* =============================================================
   06-Functions / 04-scope-and-closure / Q15
   ============================================================= */

// ---- QUESTION ----
// Why do functions created inside a for loop with var all report the same final loop value?

// ---- EXPLANATION ----
// With var in a loop, only one variable is created for the whole loop, not a separate one for each iteration.
// Every function created inside the loop holds onto that SAME variable via closure.
// Once the loop ends, that variable's value becomes the limit (3 here), so every function shows 3.
// Common bug: trying to pass an index to a button click handler or callback ->
// every handler gets the final index.
// Remember: closure doesn't copy the value, it references the variable - this is exactly where the mistake happens.

// ---- CODE ----
const varCallbackList = [];

for (var loopIndex = 0; loopIndex < 3; loopIndex++) {
  varCallbackList.push(function reportIndex() {
    return loopIndex;
  });
}

console.log("after loop, loopIndex itself ->", loopIndex);
console.log("callback 0 returns ->", varCallbackList[0]());
console.log("callback 1 returns ->", varCallbackList[1]());
console.log("callback 2 returns ->", varCallbackList[2]());

const productNameList = ["Laptop", "Phone", "Tablet"];
const brokenPrinterList = [];

for (var productIndex = 0; productIndex < productNameList.length; productIndex++) {
  brokenPrinterList.push(function printProduct() {
    return productIndex + " -> " + productNameList[productIndex];
  });
}

console.log("broken printer 0 ->", brokenPrinterList[0]());
console.log("broken printer 1 ->", brokenPrinterList[1]());

// ---- OUTPUT ----
// after loop, loopIndex itself -> 3
// callback 0 returns -> 3
// callback 1 returns -> 3
// callback 2 returns -> 3
// broken printer 0 -> 3 -> undefined
// broken printer 1 -> 3 -> undefined

// ---- ANSWER ----
// With var, the loop has just one variable, and all closures hold onto that same one, so all of them show the final loop value (3).
