/* =============================================================
   07-Arrays / 01-array-basics / Q05
   ============================================================= */

// ---- QUESTION ----
// Read the first, second and a far out-of-range index from an array, and show
// what JavaScript returns when the index does not exist.

// ---- BEKKHA (Bangla) ----
// Array index 0 theke shuru hoy, tai prothom element fruitList[0].
// Je index nei sekhane access korle JavaScript error dey na - shudhu undefined dey.
// Karon array ekta object, ar object-e na-thaka key chaile undefined pao.
// Trap: undefined pele mone hoy code thik ache, kintu porer line-e
// undefined.toUpperCase() korle tokhon TypeError bhange - error deri kore ashe.
// Tai boro index niye kaj korar age length check kora bhalo obhyash.

// ---- CODE ----
const fruitList = ["apple", "banana", "mango"];

console.log("first item ->", fruitList[0]);
console.log("second item ->", fruitList[1]);
console.log("index 99 ->", fruitList[99]);
console.log("is index 99 undefined ->", fruitList[99] === undefined);

try {
  console.log(fruitList[99].toUpperCase());
} catch (err) {
  console.log("late error message ->", err.message);
}

// ---- OUTPUT ----
// first item -> apple
// second item -> banana
// index 99 -> undefined
// is index 99 undefined -> true
// late error message -> Cannot read properties of undefined (reading 'toUpperCase')

// ---- UTTOR (short answer) ----
// Out-of-range index error dey na, undefined dey.
// Error pore ashe jokhon oi undefined-ke use kora hoy.
