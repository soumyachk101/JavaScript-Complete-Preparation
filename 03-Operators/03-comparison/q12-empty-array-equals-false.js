/* =============================================================
   03-Operators / 03-comparison / Q12
   ============================================================= */

// ---- QUESTION ----
// Why is [] == false true when an empty array is truthy?

// ---- EXPLANATION ----
// == with an object on one side first converts the object to a primitive:
// [].toString() is "", the empty string.
// false converts to the number 0, "" converts to 0, and 0 == 0 is true.
// Truthiness is a completely separate rule: every object, including [] and {},
// is truthy, so if ([]) runs its branch.
// So an empty array is "equal to false" AND "treated as true" - which is why you
// should test arrays with .length, never with == or bare truthiness.

// ---- CODE ----
console.log("[] == false      :", [] == false);
console.log("[] === false     :", [] === false);
console.log("Boolean([])      :", Boolean([]));
console.log("[].toString()    :", JSON.stringify([].toString()));
console.log("Number([])       :", Number([]));

if ([]) {
  console.log("if ([]) -> branch taken, arrays are always truthy");
}

// Other object conversions.
console.log('[0] == false     :', [0] == false);
console.log('[1] == true      :', [1] == true);
console.log('[1, 2] == "1,2"  :', [1, 2] == "1,2");
console.log("({}) == false    :", {} == false);
console.log("Number({})       :", Number({}));

// Right way: test what you actually mean.
const shoppingCart = [];
console.log("wrong: !shoppingCart        ->", !shoppingCart);
console.log("right: shoppingCart.length  ->", shoppingCart.length === 0);
console.log("right: isArray + length     ->", Array.isArray(shoppingCart) && shoppingCart.length === 0);

// ---- OUTPUT ----
// [] == false      : true
// [] === false     : false
// Boolean([])      : true
// [].toString()    : ""
// Number([])       : 0
// if ([]) -> branch taken, arrays are always truthy
// [0] == false     : true
// [1] == true      : true
// [1, 2] == "1,2"  : true
// ({}) == false    : false
// Number({})       : NaN
// wrong: !shoppingCart        -> false
// right: shoppingCart.length  -> true
// right: isArray + length     -> true

// ---- ANSWER ----
// [] converts to "" then 0 for ==, matching false, but every object is truthy -
// test arrays with .length instead.
