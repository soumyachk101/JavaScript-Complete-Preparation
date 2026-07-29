/* =============================================================
   02-DataTypes / 04-objects-and-conversion / Q13
   ============================================================= */

// ---- QUESTION ----
// How does an object turn itself into a string or a number?

// ---- EXPLANATION ----
// JavaScript asks the object: it calls valueOf first when a number is wanted,
// and toString when text is wanted. The default toString for a plain object is
// the famous "[object Object]".
// You can override either one, which is how Date objects print sensibly and how
// a custom class can behave like a number.

// ---- CODE ----
const plainObject = { value: 42 };
console.log("default text:", String(plainObject));
console.log("default number:", Number(plainObject));

const money = {
  amount: 250,
  valueOf() { return this.amount; },
  toString() { return "Rs " + this.amount; },
};

console.log("in maths      :", money * 2);
console.log("in text       :", `${money}`);
console.log("in comparison :", money > 100);

// ---- OUTPUT ----
// default text: [object Object]
// default number: NaN
// in maths      : 500
// in text       : Rs 250
// in comparison : true

// ---- ANSWER ----
// It calls valueOf for numbers and toString for text; overriding them controls
// how the object converts.
