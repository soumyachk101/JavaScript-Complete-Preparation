/* =============================================================
   02-DataTypes / 03-strings-and-booleans / Q08
   ============================================================= */

// ---- QUESTION ----
// Why does `if (myArray)` run even when the array is empty?

// ---- EXPLANATION ----
// Because every object is truthy, and an array IS an object - its contents are
// irrelevant to the truthiness test.
// To ask "does it have items?" check the length: array.length === 0 for empty,
// or Object.keys(obj).length === 0 for an object.

// ---- CODE ----
const emptyList = [];
const emptyObject = {};

if (emptyList) console.log("empty array passed the if");
if (emptyObject) console.log("empty object passed the if");

console.log("Boolean([]):", Boolean(emptyList));
console.log("correct emptiness check:", emptyList.length === 0);
console.log("object emptiness check:", Object.keys(emptyObject).length === 0);

// The trap in real code:
function describeCart(cartItems) {
  if (cartItems.length === 0) return "cart is empty";
  return `cart has ${cartItems.length} items`;
}
console.log(describeCart([]));
console.log(describeCart(["pen", "book"]));

// ---- OUTPUT ----
// empty array passed the if
// empty object passed the if
// Boolean([]): true
// correct emptiness check: true
// object emptiness check: true
// cart is empty
// cart has 2 items

// ---- ANSWER ----
// Objects are always truthy - check array.length or Object.keys(obj).length
// instead.
