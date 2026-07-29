/* =============================================================
   07-Arrays / 01-array-basics / Q01
   ============================================================= */

// ---- QUESTION ----
// Create an array of fruit names using the square bracket literal syntax, then
// print the whole array and its length to the console.

// ---- BEKKHA (Bangla) ----
// Array banano-r shob theke shohoj upay holo array literal, mane square bracket [].
// Bhitore comma diye elements likhi, JavaScript nije index 0, 1, 2 boshiye dey.
// Ekta empty array [] o legal - tar length hoy 0, kono error hoy na.
// Trap: array literal-e last comma dile (trailing comma) seta count hoy na,
// tai [ "a", "b", ] er length 2, 3 noy.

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

// ---- UTTOR (short answer) ----
// Array literal [] diye array banai, length automatic count hoy.
// Trailing comma extra element toiri kore na.
