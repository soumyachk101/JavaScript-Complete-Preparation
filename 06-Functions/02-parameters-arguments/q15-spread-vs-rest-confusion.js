/* =============================================================
   06-Functions / 02-parameters-arguments / Q15
   ============================================================= */

// ---- QUESTION ----
// The "..." token is used for both spread and rest -- how do you tell which is
// which?

// ---- BEKKHA (Bangla) ----
// Ek-i token, kintu jaygar upor depend kore mane ulta:
// - Function DEFINITION er parameter list e "..." mane REST -> onek argument ke
//   ekta array te GUTIYE nay (collect).
// - Function CALL e ba array/object literal e "..." mane SPREAD -> ekta array/object
//   ke alada alada tukro te CHORIYE dey (expand).
// Common bug: call er somoy spread korte bhule giye puro array pathiye deoa,
// ba definition e spread bhebe rest parameter ke array bhabar bodole single
// value bhaba. Mone rakho: left side (define) = collect, right side (call) = expand.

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

// ---- UTTOR (short answer) ----
// Definition e "..." mane rest (collect), call ba literal e "..." mane spread (expand).
// Ek token, kintu jaygar upor depend kore ulta kaj kore.
