/* =============================================================
   07-Arrays / 02-add-and-remove / Q01
   ============================================================= */

// ---- QUESTION ----
// Create an array of fruits, add one more fruit to the end using push(),
// and show both the updated array and the value that push() returns.

// ---- BEKKHA (Bangla) ----
// push() array-er sesh-e notun item boshay, ar eta array return kore na.
// push() return kore notun length (mane koyta item ache), ekta number.
// Beginner-ra prai bhul kore likhe: fruitList = fruitList.push("mango")
// tokhon fruitList array na hoye ekta number hoye jay - eta boro trap.
// push() original array-ke mutate kore, tai alada kore assign korar dorkar nei.

// ---- CODE ----
const fruitList = ["apple", "banana"];
console.log("Start fruitList ->", fruitList);

const newLength = fruitList.push("mango");

console.log("push() returned ->", newLength);
console.log("After push fruitList ->", fruitList);
console.log("fruitList.length ->", fruitList.length);

// ---- OUTPUT ----
// Start fruitList -> [ 'apple', 'banana' ]
// push() returned -> 3
// After push fruitList -> [ 'apple', 'banana', 'mango' ]
// fruitList.length -> 3

// ---- UTTOR (short answer) ----
// push() sesh-e add kore ebong notun length return kore, array return kore na.
// Tai kokhono push()-er result-ke original array variable-e assign korben na.
