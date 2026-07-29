/* =============================================================
   01-Basics-Variables / 02-declaring-variables / Q01
   ============================================================= */

// ---- QUESTION ----
// What is a variable in JavaScript and why do we need one instead of writing the
// value directly everywhere?

// ---- BEKKHA (Bangla) ----
// Variable holo ekta NAAM deoa box jekhane value rakha thake. Value ekbar
// name-e rekhe dile porer bar sudhu naam likhlei cholbe.
// Sob theke boro labh: value poriborton korte hole EK jaygay change korlei
// sob jaygay update hoye jay -- copy-paste kora value hole protita jaygay
// khuje khuje badlate hoto, ar ekta bhule gelei bug.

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

// ---- UTTOR (short answer) ----
// Variable holo value-r naam; ek jaygay badlalei sob jaygay change hoye jay.
