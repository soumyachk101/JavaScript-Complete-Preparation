/* =============================================================
   01-Basics-Variables / 02-declaring-variables / Q01
   ============================================================= */

// ---- QUESTION ----
// What is a variable in JavaScript and why do we need one instead of writing the
// value directly everywhere?

// ---- EXPLANATION ----
// A variable is a NAMED box where a value is stored. Once a value is
// stored under a name, you can just write the name afterward instead of
// the value itself.
// The biggest benefit: if you need to change the value, changing it in
// ONE place updates it everywhere -- if the value were copy-pasted
// everywhere, you'd have to hunt down and change every occurrence, and
// missing even one causes a bug.

// ---- CODE ----
const shopName = "Soumya Electronics";
const itemPrice = 1200;
const itemQuantity = 3;

console.log("Welcome to " + shopName);
console.log("Price per item:", itemPrice);
console.log("Quantity:", itemQuantity);
console.log("Total payable:", itemPrice * itemQuantity);
console.log("Thank you for shopping at " + shopName);

// ---- OUTPUT ----
// Welcome to Soumya Electronics
// Price per item: 1200
// Quantity: 3
// Total payable: 3600
// Thank you for shopping at Soumya Electronics

// ---- ANSWER ----
// A variable is a name for a value; changing it in one place updates it
// everywhere.
