/* =============================================================
   06-Functions / 02-parameters-arguments / Q15
   ============================================================= */

// ---- QUESTION ----
// The "..." token is used for both spread and rest -- how do you tell which is
// which?

// ---- EXPLANATION ----
// It's the same token, but its meaning depends on where it's used:
// - In a function DEFINITION's parameter list, "..." means REST -> it COLLECTS
//   many arguments into one array.
// - At a function CALL, or in an array/object literal, "..." means SPREAD -> it
//   EXPANDS one array/object into separate pieces.
// Common bug: forgetting to spread at a call and sending the whole array
// instead, or in a definition, thinking of it as spread instead of treating
// the rest parameter as an array. Remember: left side (define) = collect, right side (call) = expand.

// ---- CODE ----
// REST -> in the definition, collects many arguments into one array
function collectPrices(...itemPrices) {
  console.log("REST collected:", itemPrices, "| length:", itemPrices.length);
  return itemPrices;
}

// SPREAD -> at the call, expands one array into many arguments
const priceList = [100, 200, 300];
console.log("SPREAD then REST:", collectPrices(...priceList));
console.log("NO spread (one array argument):", collectPrices(priceList));

// Same token, both used in one line
function describeOrder(customerName, ...itemNames) {
  return customerName + " ordered " + itemNames.length + " item(s): " + itemNames.join(", ");
}
const orderArguments = ["Soumya", "Book", "Pen", "Bag"];
console.log(describeOrder(...orderArguments));

// Spread also works in array and object literals (still "expand")
const baseTags = ["js", "functions"];
const allTags = [...baseTags, "params"];
console.log("Array spread:", allTags);

const baseConfig = { retryCount: 3, timeoutMs: 1000 };
const finalConfig = { ...baseConfig, timeoutMs: 5000 };
console.log("Object spread:", finalConfig);

// Rest also works in destructuring (still "collect")
const [firstTag, ...remainingTags] = allTags;
console.log("Destructuring rest -> firstTag:", firstTag, "| remainingTags:", remainingTags);

// ---- OUTPUT ----
// REST collected: [ 100, 200, 300 ] | length: 3
// SPREAD then REST: [ 100, 200, 300 ]
// REST collected: [ [ 100, 200, 300 ] ] | length: 1
// NO spread (one array argument): [ [ 100, 200, 300 ] ]
// Soumya ordered 3 item(s): Book, Pen, Bag
// Array spread: [ 'js', 'functions', 'params' ]
// Object spread: { retryCount: 3, timeoutMs: 5000 }
// Destructuring rest -> firstTag: js | remainingTags: [ 'functions', 'params' ]

// ---- ANSWER ----
// In a definition, "..." means rest (collect); at a call or in a literal, "..." means spread (expand).
// Same token, but it does the opposite job depending on where it's used.
