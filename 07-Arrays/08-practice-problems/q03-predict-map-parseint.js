/* =============================================================
   07-Arrays / 08-practice-problems / Q03
   ============================================================= */

// ---- QUESTION ----
// Predict the output before running:
//   console.log(["1", "7", "11"].map(parseInt));
// It looks like a clean way to turn three strings into three numbers.
// Is it?

// ---- EXPLANATION ----
// map() calls its callback with three arguments: (element, index, wholeArray).
// parseInt accepts two arguments: (stringValue, radix). So the index silently
// lands in the radix slot, and every element is parsed in a different number base.
// parseInt("1", 0) -> radix 0 means "guess", so decimal, giving 1.
// parseInt("7", 1) -> base 1 does not exist, so NaN.
// parseInt("11", 2) -> binary 11 is 3.
// Trap: this is the classic "extra arguments" bug - it bites any one-argument
// function you pass to map by name. Wrap it in an arrow, or use Number.

// ---- CODE ----
const numericStrings = ["1", "7", "11"];

console.log("Step 1 - numericStrings ->", numericStrings);

const brokenNumbers = numericStrings.map(parseInt);
console.log("Step 2 - map(parseInt) ->", brokenNumbers);

// Exactly what map passed to parseInt on each pass:
numericStrings.forEach(function (currentString, index) {
  console.log("Step 3 - parseInt(" + JSON.stringify(currentString) + ", " + index + ") ->", parseInt(currentString, index));
});

// Fix 1 - Number takes only one argument, so the index is harmless:
const withNumber = numericStrings.map(Number);
console.log("Step 4 - map(Number) ->", withNumber);

// Fix 2 - keep parseInt but pin the radix yourself:
const withExplicitRadix = numericStrings.map(function (currentString) {
  return parseInt(currentString, 10);
});
console.log("Step 5 - map with explicit radix 10 ->", withExplicitRadix);

// Where the two fixes differ: parseInt stops at the first bad character, Number does not.
console.log("Step 6 - parseInt('12px', 10) ->", parseInt("12px", 10));
console.log("Step 7 - Number('12px') ->", Number("12px"));

// ---- OUTPUT ----
// Step 1 - numericStrings -> [ '1', '7', '11' ]
// Step 2 - map(parseInt) -> [ 1, NaN, 3 ]
// Step 3 - parseInt("1", 0) -> 1
// Step 3 - parseInt("7", 1) -> NaN
// Step 3 - parseInt("11", 2) -> 3
// Step 4 - map(Number) -> [ 1, 7, 11 ]
// Step 5 - map with explicit radix 10 -> [ 1, 7, 11 ]
// Step 6 - parseInt('12px', 10) -> 12
// Step 7 - Number('12px') -> NaN

// ---- ANSWER ----
// It prints [ 1, NaN, 3 ], because map passes the index as parseInt's radix.
// Use map(Number), or map(s => parseInt(s, 10)) if you need parseInt's behaviour.
