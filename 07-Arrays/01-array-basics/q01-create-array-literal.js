/* =============================================================
   07-Arrays / 01-array-basics / Q01
   ============================================================= */

// ---- QUESTION ----
// Create an array of fruit names using the square bracket literal syntax, then
// print the whole array and its length to the console.

// ---- EXPLANATION ----
// The simplest way to create an array is the array literal syntax, i.e. square brackets [].
// You write elements inside separated by commas, and JavaScript automatically assigns index 0, 1, 2, etc.
// An empty array [] is also legal - its length is 0, and no error occurs.
// Trap: a trailing comma in an array literal (a comma after the last element) is not counted,
// so [ "a", "b", ] has a length of 2, not 3.

// ---- CODE ----
const fruitList = ["apple", "banana", "mango"];
const emptyBasket = [];

console.log("fruitList ->", fruitList);
console.log("fruitList length ->", fruitList.length);
console.log("emptyBasket ->", emptyBasket);
console.log("emptyBasket length ->", emptyBasket.length);

const trailingCommaList = ["apple", "banana", ];
console.log("trailingCommaList length ->", trailingCommaList.length);

// ---- OUTPUT ----
// fruitList -> [ 'apple', 'banana', 'mango' ]
// fruitList length -> 3
// emptyBasket -> []
// emptyBasket length -> 0
// trailingCommaList length -> 2

// ---- ANSWER ----
// An array literal [] creates the array, and length is counted automatically.
// A trailing comma does not create an extra element.
