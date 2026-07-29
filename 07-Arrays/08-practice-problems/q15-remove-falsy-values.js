/* =============================================================
   07-Arrays / 08-practice-problems / Q15
   ============================================================= */

// ---- QUESTION ----
// Remove every falsy value from an array in one expression. Which values exactly
// count as falsy, and what surprising things survive the filter?

// ---- EXPLANATION ----
// filter keeps an element whenever the callback returns something truthy. The
// Boolean function turns any value into exactly that truthiness, so passing
// Boolean itself as the callback - filter(Boolean) - keeps precisely the truthy ones.
// There are exactly eight falsy values in JavaScript: false, 0, -0, 0n, "",
// null, undefined and NaN. Everything else is truthy.
// Trap: an empty array [] and an empty object {} are TRUTHY, so filter(Boolean)
// will not remove them. The string "0" is truthy too - only the number 0 is falsy.
// Second trap: if 0 is a real value in your data (a score, a count), filter(Boolean)
// silently deletes it. Filter on == null instead when only null and undefined are junk.

// ---- CODE ----
const messyList = [0, "hello", "", null, 42, undefined, NaN, false, "world", [], {}, "0"];

console.log("Step 1 - messy list length ->", messyList.length);
console.log("Step 2 - filter(Boolean) ->", messyList.filter(Boolean));

// Which of the eight falsy values are we dealing with:
const theEightFalsyValues = [false, 0, -0, 0n, "", null, undefined, NaN];
theEightFalsyValues.forEach(function (currentValue) {
  console.log("Step 3 - Boolean(" + String(currentValue) + ") ->", Boolean(currentValue));
});

// Things that look empty but are truthy:
console.log("Step 4 - Boolean([]) ->", Boolean([]));
console.log("Step 5 - Boolean({}) ->", Boolean({}));
console.log("Step 6 - Boolean('0') ->", Boolean("0"));
console.log("Step 7 - Boolean(' ') ->", Boolean(" "));

// The trap where a legitimate 0 disappears:
const scoreList = [10, 0, 7, 0, 3];
console.log("Step 8 - scores through filter(Boolean), zeros lost ->", scoreList.filter(Boolean));

const onlyMissingRemoved = scoreList.filter(function (currentScore) {
  return currentScore !== null && currentScore !== undefined;
});
console.log("Step 9 - keeping real zeros ->", onlyMissingRemoved);

// A common real use: clean up user input before saving.
const rawTagInput = ["  ", "javascript", "", "arrays", null, "javascript"];
const cleanTags = [...new Set(rawTagInput
  .filter(function (currentTag) {
    return typeof currentTag === "string";
  })
  .map(function (currentTag) {
    return currentTag.trim();
  })
  .filter(Boolean))];
console.log("Step 10 - cleaned and deduped tags ->", cleanTags);

// ---- OUTPUT ----
// Step 1 - messy list length -> 12
// Step 2 - filter(Boolean) -> [ 'hello', 42, 'world', [], {}, '0' ]
// Step 3 - Boolean(false) -> false
// Step 3 - Boolean(0) -> false
// Step 3 - Boolean(0) -> false
// Step 3 - Boolean(0) -> false
// Step 3 - Boolean() -> false
// Step 3 - Boolean(null) -> false
// Step 3 - Boolean(undefined) -> false
// Step 3 - Boolean(NaN) -> false
// Step 4 - Boolean([]) -> true
// Step 5 - Boolean({}) -> true
// Step 6 - Boolean('0') -> true
// Step 7 - Boolean(' ') -> true
// Step 8 - scores through filter(Boolean), zeros lost -> [ 10, 7, 3 ]
// Step 9 - keeping real zeros -> [ 10, 0, 7, 0, 3 ]
// Step 10 - cleaned and deduped tags -> [ 'javascript', 'arrays' ]

// ---- ANSWER ----
// list.filter(Boolean) drops the eight falsy values: false, 0, -0, 0n, "", null,
// undefined, NaN. [] and {} and "0" are truthy and survive - and so do your real zeros
// only if you filter on == null instead.
