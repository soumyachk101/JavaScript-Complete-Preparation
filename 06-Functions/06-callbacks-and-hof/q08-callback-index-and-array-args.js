/* =============================================================
   06-Functions / 06-callbacks-and-hof / Q08
   ============================================================= */

// ---- QUESTION ----
// What are the three arguments that array methods pass to your callback, and what bug happens when you forget the second one?

// ---- BEKKHA (Bangla) ----
// forEach, map, filter protita callback ke tinta jinis dey: (element, index, wholeArray).
// Tumi jotota lagbe totota parameter nite paro - baki gulo chup chap drop hoy.
// Keno dorkar: index diye position bola jay, wholeArray diye pashe r element dekha jay.
// Classic bug: ["10","10","10"].map(parseInt) - parseInt(value, index) hoye jay,
// karon parseInt er second parameter radix, tai output [10, NaN, 2] ase.

// ---- CODE ----
const studentList = ["Soumya", "Rahim", "Karim"];

studentList.forEach(function showStudent(studentName, studentIndex, wholeList) {
  console.log("index " + studentIndex + " -> " + studentName + " of total " + wholeList.length);
});

const numberedList = studentList.map((studentName, studentIndex) => (studentIndex + 1) + ". " + studentName);
console.log("numberedList:", numberedList);

// use the third argument to compare with the neighbour
const priceList = [100, 120, 90, 150];
const risingPrices = priceList.filter((currentPrice, priceIndex, wholeArray) => {
  if (priceIndex === 0) return false;
  return currentPrice > wholeArray[priceIndex - 1];
});
console.log("prices higher than the previous one:", risingPrices);

// the famous parseInt trap
const brokenParse = ["10", "10", "10"].map(parseInt);
console.log("map(parseInt) broken result:", brokenParse);

const fixedParse = ["10", "10", "10"].map((textValue) => parseInt(textValue, 10));
console.log("fixed with explicit radix:", fixedParse);

// ---- OUTPUT ----
// __OUTPUT__

// ---- UTTOR (short answer) ----
// Callback pay (element, index, wholeArray) - jotota dorkar totota nao.
// map(parseInt) bhulbe na: index radix hoye jay, tai (v) => parseInt(v, 10) likho.
