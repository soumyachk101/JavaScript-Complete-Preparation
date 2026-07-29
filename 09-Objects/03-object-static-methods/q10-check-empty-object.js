/* =============================================================
   09-Objects / 03-object-static-methods / Q10
   ============================================================= */

// ---- QUESTION ----
// How do you correctly check whether an object is empty?

// ---- EXPLANATION ----
// {} === {} is never true — they're two different references. So equality
// can't be used to check this.
// The correct way: Object.keys(obj).length === 0.
// A check like if (obj) doesn't work either, since even an empty object is truthy.
// JSON.stringify(obj) === "{}" works but is slow and gives a wrong answer for undefined values.

// ---- CODE ----
const emptyBasket = {};
const filledBasket = { apple: 2 };

console.log("if(obj) truthy? ->", Boolean(emptyBasket));
console.log("{} === {} ->", emptyBasket === {});
console.log("keys length for empty =", Object.keys(emptyBasket).length === 0);
console.log("keys length for filled =", Object.keys(filledBasket).length === 0);

const trickyObject = { maybe: undefined };
console.log("one with an undefined value isn't empty ->", Object.keys(trickyObject).length === 0);
console.log("but JSON says =", JSON.stringify(trickyObject));

// ---- OUTPUT ----
// if(obj) truthy? -> true
// {} === {} -> false
// keys length for empty = true
// keys length for filled = false
// one with an undefined value isn't empty -> false
// but JSON says = {}

// ---- ANSWER ----
// To check if it's empty, use Object.keys(obj).length === 0, never === {}.
