/* =============================================================
   12-ES6-Features / 03-template-literals / Q03
   ============================================================= */

// ---- QUESTION ----
// What does a template literal improve compared to building the same sentence
// with the + operator?

// ---- EXPLANATION ----
// The old way alternates between quoted fragments and values, so every space
// has to be typed inside a quote and every value needs its own + pair.
// A template literal keeps the sentence in one readable piece and the values
// sit exactly where they belong.
// Both produce an identical string, so this is about readability and about
// avoiding the classic missing-space and misplaced-paren bugs.
// The trap with + is precedence: "Total: " + price * qty works, but
// "Total: " + price + qty concatenates instead of adding.

// ---- CODE ----
const productName = "Notebook";
const unitPrice = 45;
const quantity = 3;

const oldWay = "Order: " + quantity + " x " + productName + " = " + unitPrice * quantity + " rupees";
const newWay = `Order: ${quantity} x ${productName} = ${unitPrice * quantity} rupees`;

console.log("old way:", oldWay);
console.log("new way:", newWay);
console.log("identical strings:", oldWay === newWay);

console.log("missing space bug:", "Total:" + quantity);
console.log("precedence bug   :", "Total: " + unitPrice + quantity);
console.log("template is clear:", `Total: ${unitPrice + quantity}`);

// ---- OUTPUT ----
// old way: Order: 3 x Notebook = 135 rupees
// new way: Order: 3 x Notebook = 135 rupees
// identical strings: true
// missing space bug: Total:3
// precedence bug   : Total: 453
// template is clear: Total: 48

// ---- ANSWER ----
// Both build the same string, but the template literal reads as one sentence
// and removes the quote-plus-quote juggling that causes spacing bugs.
