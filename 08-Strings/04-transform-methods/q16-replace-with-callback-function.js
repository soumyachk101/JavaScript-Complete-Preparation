/* =============================================================
   08-Strings / 04-transform-methods / Q16
   ============================================================= */

// ---- QUESTION ----
// How do you compute each replacement value instead of using a fixed string,
// by passing a callback function to replace()?

// ---- EXPLANATION ----
// When the second argument is a function, replace() calls it for every match
// and uses the RETURNED value as the replacement text.
// The callback receives the matched text first, then any capture groups, so
// you can transform, look up or calculate whatever you need.
// Trap: the callback must RETURN a value — forgetting the return produces
// "undefined" inside the output instead of a helpful error.

// ---- CODE ----
const priceListText = "shirt 20, jeans 45, cap 10";

const doubledPrices = priceListText.replace(/\d+/g, (matchedNumber) => {
  return String(Number(matchedNumber) * 2);
});
console.log("doubled prices ->", doubledPrices);

const shoutedWords = "make this loud".replace(/\b\w/g, (firstLetter) => firstLetter.toUpperCase());
console.log("capitalized    ->", shoutedWords);

const brokenCallback = priceListText.replace(/\d+/g, (matchedNumber) => {
  Number(matchedNumber) * 2;
});
console.log("missing return ->", brokenCallback);

// ---- OUTPUT ----
// doubled prices -> shirt 40, jeans 90, cap 20
// capitalized    -> Make This Loud
// missing return -> shirt undefined, jeans undefined, cap undefined

// ---- ANSWER ----
// A replace() callback runs per match and its return value becomes the
// replacement; forgetting to return injects "undefined" into the result.
