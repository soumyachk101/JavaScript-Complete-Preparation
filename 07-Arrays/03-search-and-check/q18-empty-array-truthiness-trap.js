/* =============================================================
   07-Arrays / 03-search-and-check / Q18
   ============================================================= */

// ---- QUESTION ----
// Show the correct way to check whether an array is empty using length === 0, and
// demonstrate the trap that an empty array is truthy in an if statement.

// ---- EXPLANATION ----
// In JavaScript, ALL objects are truthy, and an array is an object too - so [] is truthy!
// So writing if (someList) will treat even an empty array as "present", which is a big bug.
// The correct check: someList.length === 0 means empty, someList.length > 0 means it has items.
// Trap: [] == false is true because during == comparison [] converts to "" then to 0, but
// Boolean([]) is true - these are two different paths, so never use == here.
// Safer version: Array.isArray(list) && list.length > 0 - also protects against null/undefined.

// ---- CODE ----
const emptyBasket = [];
const filledBasket = ["soap", "shampoo"];

console.log("Step 1 - empty basket length:", emptyBasket.length);
console.log("Step 2 - correct empty check:", emptyBasket.length === 0);
console.log("Step 3 - filled basket empty check:", filledBasket.length === 0);

console.log("Step 4 - Boolean of empty array:", Boolean(emptyBasket));
console.log("Step 5 - trap: if (emptyBasket) would run because it is truthy");

if (emptyBasket) {
  console.log("Step 6 - inside the if, but the basket has", emptyBasket.length, "items");
}

console.log("Step 7 - loose [] == false:", emptyBasket == false);
console.log("Step 8 - but Boolean([]) is:", Boolean(emptyBasket));
console.log("Step 9 - these two disagree, so never use == here");

function describeBasket(basketList) {
  if (!Array.isArray(basketList) || basketList.length === 0) {
    return "basket is empty";
  }
  return "basket has " + basketList.length + " items";
}

console.log("Step 10 - describe empty basket:", describeBasket(emptyBasket));
console.log("Step 11 - describe filled basket:", describeBasket(filledBasket));
console.log("Step 12 - describe undefined input:", describeBasket(undefined));

// ---- OUTPUT ----
// Step 1 - empty basket length: 0
// Step 2 - correct empty check: true
// Step 3 - filled basket empty check: false
// Step 4 - Boolean of empty array: true
// Step 5 - trap: if (emptyBasket) would run because it is truthy
// Step 6 - inside the if, but the basket has 0 items
// Step 7 - loose [] == false: true
// Step 8 - but Boolean([]) is: true
// Step 9 - these two disagree, so never use == here
// Step 10 - describe empty basket: basket is empty
// Step 11 - describe filled basket: basket has 2 items
// Step 12 - describe undefined input: basket is empty

// ---- ANSWER ----
// [] is truthy, so if (list) cannot detect an empty array - you need list.length === 0.
// Safe form: Array.isArray(list) && list.length > 0.
