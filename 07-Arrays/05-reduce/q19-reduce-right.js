/* =============================================================
   07-Arrays / 05-reduce / Q19
   ============================================================= */

// ---- QUESTION ----
// How does reduceRight() differ from reduce()?

// ---- EXPLANATION ----
// reduceRight() starts from the last element and moves toward the first.
// For order-independent operations like sum, there's no difference.
// But for string concatenation or subtraction, order matters - the result will differ.
// reduceRight() is genuinely useful for function composition (right to left).

// ---- CODE ----
const letterList = ["a", "b", "c", "d"];

const leftToRight = letterList.reduce(function (builtText, currentLetter) {
  return builtText + currentLetter;
}, "");
const rightToLeft = letterList.reduceRight(function (builtText, currentLetter) {
  return builtText + currentLetter;
}, "");

const numberList = [100, 20, 5];
const subtractLeft = numberList.reduce(function (runningValue, currentNumber) { return runningValue - currentNumber; });
const subtractRight = numberList.reduceRight(function (runningValue, currentNumber) { return runningValue - currentNumber; });

console.log("using reduce ->", leftToRight);
console.log("using reduceRight ->", rightToLeft);
console.log("subtract left ->", subtractLeft, "| subtract right ->", subtractRight);

// ---- OUTPUT ----
// using reduce -> abcd
// using reduceRight -> dcba
// subtract left -> 75 | subtract right -> -115

// ---- ANSWER ----
// reduceRight() starts from the right side; results differ for order-dependent operations.
