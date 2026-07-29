/* =============================================================
   08-Strings / 01-string-basics / Q22
   ============================================================= */

// ---- QUESTION ----
// What kinds of expressions can you put inside the ${ } of a template literal?

// ---- EXPLANATION ----
// Inside ${} you can put any expression — math, a function call, a
// ternary, property access — anything that returns a value.
// You cannot put a statement like if or for in there, because those don't
// return a value.
// The result gets automatically converted to a string.
// The trap is that putting an object directly in there gives
// "[object Object]", so you need JSON.stringify or a specific property instead.

// ---- CODE ----
const itemPrice = 250;
const itemCount = 3;
const buyerInfo = { name: "Soumya", isMember: true };

function calculateDiscount(totalAmount) {
  return totalAmount > 500 ? totalAmount * 0.1 : 0;
}

const totalAmount = itemPrice * itemCount;

console.log(`math here -> ${itemPrice} x ${itemCount} = ${itemPrice * itemCount}`);
console.log(`function call -> discount ${calculateDiscount(totalAmount)}`);
console.log(`ternary -> ${buyerInfo.isMember ? "member" : "guest"}`);
console.log(`property -> ${buyerInfo.name}`);
console.log(`object directly -> ${buyerInfo}`);
console.log(`using JSON -> ${JSON.stringify(buyerInfo)}`);

// ---- OUTPUT ----
// math here -> 250 x 3 = 750
// function call -> discount 75
// ternary -> member
// property -> Soumya
// object directly -> [object Object]
// using JSON -> {"name":"Soumya","isMember":true}

// ---- ANSWER ----
// Any expression works (math, calls, ternary), but statements don't.
