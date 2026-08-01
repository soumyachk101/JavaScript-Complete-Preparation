/* =============================================================
   03-Operators / 04-logical-and-others / Q21
   ============================================================= */

// ---- QUESTION ----
// What does the comma operator do, and where does it actually show up?

// ---- EXPLANATION ----
// "expressionA, expressionB" evaluates BOTH expressions left to right and the
// whole thing evaluates to the value of the LAST one - the earlier ones only
// run for their side effects and their own values are discarded.
// It is easy to confuse with commas that separate function arguments or array
// items, which are NOT the comma operator - it only applies inside a single
// expression, most commonly the increment clause of a for loop.
// Outside of a for loop header it is rarely a good idea, since it hides a
// second action inside what looks like one expression.

// ---- CODE ----
const commaResult = (1 + 1, 2 + 2, 3 + 3);
console.log("(1+1, 2+2, 3+3) evaluates to:", commaResult);

// The classic legitimate use: updating two loop variables at once.
const collectedPairs = [];
for (let leftIndex = 0, rightIndex = 4; leftIndex < rightIndex; leftIndex++, rightIndex--) {
  collectedPairs.push([leftIndex, rightIndex]);
}
console.log("pairs from dual-variable loop:", JSON.stringify(collectedPairs));

// Side effects on the left still happen even though only the last value counts.
let sideEffectLog = [];
function track(label, value) {
  sideEffectLog.push(label);
  return value;
}
const finalValue = (track("first", 1), track("second", 2), track("third", 3));
console.log("side effects ran in order:", sideEffectLog);
console.log("but only the last value survives:", finalValue);

// ---- OUTPUT ----
// (1+1, 2+2, 3+3) evaluates to: 6
// pairs from dual-variable loop: [[0,4],[1,3]]
// side effects ran in order: [ 'first', 'second', 'third' ]
// but only the last value survives: 3

// ---- ANSWER ----
// The comma operator runs every expression left to right and returns only the
// last one's value - useful mainly in a for loop's update clause.
