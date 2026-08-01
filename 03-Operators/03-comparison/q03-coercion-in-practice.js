/* =============================================================
   03-Operators / 03-comparison / Q03
   ============================================================= */

// ---- QUESTION ----
// What conversion rules does == actually follow?

// ---- EXPLANATION ----
// The short version: null == undefined and nothing else; NaN equals nothing;
// a boolean is converted to a number first; a string compared with a number is
// converted to a number; an object compared with a primitive is converted with
// valueOf/toString.
// So false == "0" is true because false becomes 0 and "0" becomes 0.
// Two objects are never == unless they are the same reference.
// Knowing the rules is useful for reading code; it is not a reason to write ==.

// ---- CODE ----
const coercionCases = [
  ["1", 1],
  [true, 1],
  [true, "1"],
  [false, "0"],
  [false, ""],
  [null, 0],
  [undefined, 0],
  [NaN, NaN],
  [[1], 1],
  [{}, "[object Object]"],
];

for (const [leftValue, rightValue] of coercionCases) {
  console.log(
    (String(JSON.stringify(leftValue)) + " == " + String(JSON.stringify(rightValue))).padEnd(32),
    "->", String(leftValue == rightValue).padEnd(5),
    "| Number(left):", String(Number(leftValue)).padEnd(6),
    "| Number(right):", Number(rightValue)
  );
}

// Two distinct objects are never loosely equal.
const firstObject = { id: 1 };
const secondObject = { id: 1 };
console.log("distinct objects ==:", firstObject == secondObject);
console.log("same reference    ==:", firstObject == firstObject);

// ---- OUTPUT ----
// "1" == 1                         -> true  | Number(left): 1      | Number(right): 1
// true == 1                        -> true  | Number(left): 1      | Number(right): 1
// true == "1"                      -> true  | Number(left): 1      | Number(right): 1
// false == "0"                     -> true  | Number(left): 0      | Number(right): 0
// false == ""                      -> true  | Number(left): 0      | Number(right): 0
// null == 0                        -> false | Number(left): 0      | Number(right): 0
// undefined == 0                   -> false | Number(left): NaN    | Number(right): 0
// null == null                     -> false | Number(left): NaN    | Number(right): NaN
// [1] == 1                         -> true  | Number(left): 1      | Number(right): 1
// {} == "[object Object]"          -> true  | Number(left): NaN    | Number(right): NaN
// distinct objects ==: false
// same reference    ==: true

// ---- ANSWER ----
// == converts booleans and strings to numbers and objects to primitives before
// comparing; only null and undefined are equal to each other.
