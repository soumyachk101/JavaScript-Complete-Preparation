/* =============================================================
   07-Arrays / 07-destructuring-and-2d / Q10
   ============================================================= */

// ---- QUESTION ----
// A function can only return one value - use an array plus destructuring to
// return two related results and unpack them at the call site.

// ---- EXPLANATION ----
// Returning an array is the standard way to hand back several values at once,
// and destructuring at the call site turns them straight into named variables.
// The caller chooses the names, so the same function reads well in every context.
// Use an array when order is obvious and there are two or three values.
// Trap: with many results, order becomes hard to remember - return an object
// and destructure by key instead, so the caller cannot mix positions up.

// ---- CODE ----
function divideWithRemainder(dividend, divisor) {
  return [Math.floor(dividend / divisor), dividend % divisor];
}

const [wholePart, leftoverPart] = divideWithRemainder(17, 5);
console.log("Step 1 - wholePart   :", wholePart);
console.log("Step 1 - leftoverPart:", leftoverPart);

// The caller picks the names
const [boxesFilled, itemsLeftOver] = divideWithRemainder(23, 6);
console.log("Step 2 - boxesFilled:", boxesFilled, "itemsLeftOver:", itemsLeftOver);

// Return min and max together
function findRange(numberList) {
  return [Math.min(...numberList), Math.max(...numberList)];
}
const [lowestScore, highestScore] = findRange([44, 91, 12, 78]);
console.log("Step 3 - lowestScore:", lowestScore, "highestScore:", highestScore);

// Take only what you need
const [justTheQuotient] = divideWithRemainder(100, 7);
console.log("Step 4 - justTheQuotient:", justTheQuotient);

// Many values read better as an object
function analyzeText(inputText) {
  return {
    characterCount: inputText.length,
    wordCount: inputText.split(" ").length,
    upperCaseText: inputText.toUpperCase(),
  };
}
const { wordCount, upperCaseText } = analyzeText("arrays are fun");
console.log("Step 5 - wordCount:", wordCount, "upperCaseText:", upperCaseText);

// ---- OUTPUT ----
// Step 1 - wholePart   : 3
// Step 1 - leftoverPart: 2
// Step 2 - boxesFilled: 3 itemsLeftOver: 5
// Step 3 - lowestScore: 12 highestScore: 91
// Step 4 - justTheQuotient: 14
// Step 5 - wordCount: 3 upperCaseText: ARRAYS ARE FUN

// ---- ANSWER ----
// Return an array of results and destructure them at the call site to get
// several named values. Switch to an object once order stops being obvious.
