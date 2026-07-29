/* =============================================================
   07-Arrays / 05-reduce / Q19
   ============================================================= */

// ---- QUESTION ----
// How does reduceRight() differ from reduce()?

// ---- BEKKHA (Bangla) ----
// reduceRight() sesh element theke shuru kore prothom-er dike ashe.
// Sum-er moto order-independent kaje kono tofat hoy na.
// Kintu string jorate ba subtraction-e order matter kore - tokhon result alada.
// Function composition-e (right to left) reduceRight() sotti-i kaje lage.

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

console.log("reduce diye ->", leftToRight);
console.log("reduceRight diye ->", rightToLeft);
console.log("subtract left ->", subtractLeft, "| subtract right ->", subtractRight);

// ---- OUTPUT ----
// reduce diye -> abcd
// reduceRight diye -> dcba
// subtract left -> 75 | subtract right -> -115

// ---- UTTOR (short answer) ----
// reduceRight() dan dik theke shuru kore; order-dependent kaje result alada hoy.
