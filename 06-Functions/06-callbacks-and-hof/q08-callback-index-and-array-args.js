/* =============================================================
   06-Functions / 06-callbacks-and-hof / Q08
   ============================================================= */

// ---- QUESTION ----
// What are the three arguments that array methods pass to your callback, and what bug happens when you forget the second one?

// ---- EXPLANATION ----
// forEach, map, filter give the callback three things: (element, index, wholeArray).
// You can take as many parameters as needed - the rest are silently dropped.
// Why it's needed: index tells the position, wholeArray lets you look at neighboring elements.
// Classic bug: ["10","10","10"].map(parseInt) - this becomes parseInt(value,
// index), because parseInt's second parameter is the radix, so the output is [10, NaN, 2].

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
// index 0 -> Soumya of total 3
// index 1 -> Rahim of total 3
// index 2 -> Karim of total 3
// numberedList: [ '1. Soumya', '2. Rahim', '3. Karim' ]
// prices higher than the previous one: [ 120, 150 ]
// map(parseInt) broken result: [ 10, NaN, 2 ]
// fixed with explicit radix: [ 10, 10, 10 ]

// ---- ANSWER ----
// The callback receives (element, index, wholeArray) - take as many as you need.
// Don't forget the map(parseInt) trap: the index becomes the radix, so write (v) => parseInt(v, 10).
