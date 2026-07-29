/* =============================================================
   06-Functions / 04-scope-and-closure / Q15
   ============================================================= */

// ---- QUESTION ----
// Why do functions created inside a for loop with var all report the same final loop value?

// ---- BEKKHA (Bangla) ----
// var loop e ekta matro variable toiri hoy pura loop er jonno, protita iteration er jonno alada noy.
// Loop er bhitor banano shob function oi EKTA variable ke i closure e dhore rakhe.
// Loop ses hole oi variable er value hoye jay limit (ekhane 3), tai shob function 3 i dekhay.
// Common bug: button click handler ba callback e index pathanor chesta -> shob handler ses index pay.
// Mone rakho closure value copy kore na, variable ke reference kore - ei jaygatei bhul hoy.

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

// ---- UTTOR (short answer) ----
// var loop e ekta i variable thake, shob closure sei ekta ke dhore, tai sobai loop ses er value (3) dekhay.
