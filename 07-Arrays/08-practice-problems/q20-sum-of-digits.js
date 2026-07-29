/* =============================================================
   07-Arrays / 08-practice-problems / Q20
   ============================================================= */

// ---- QUESTION ----
// For each number in an array, compute the sum of its digits. So [123, 45, 7]
// becomes [6, 9, 7]. Make it behave sensibly for negative numbers too.

// ---- EXPLANATION ----
// Two routes. The string route converts the number to a string, splits it into
// characters and sums them as numbers - short and easy to read.
// The arithmetic route repeatedly takes number % 10 for the last digit and
// Math.floor(number / 10) to drop it, which never touches strings at all.
// Negative numbers are the edge case: "-12" contains a "-" character, and
// Number("-") is NaN, which poisons the whole sum. Take Math.abs first.
// A decimal point has the same problem, so the string route should also drop any
// non-digit character if the input might not be a whole number.

// ---- CODE ----
function digitSumWithString(wholeNumber) {
  return String(Math.abs(wholeNumber))
    .split("")
    .filter(function (currentCharacter) {
      return currentCharacter >= "0" && currentCharacter <= "9";
    })
    .reduce(function (runningSum, currentCharacter) {
      return runningSum + Number(currentCharacter);
    }, 0);
}

function digitSumWithMath(wholeNumber) {
  let remaining = Math.abs(Math.trunc(wholeNumber));
  let total = 0;
  while (remaining > 0) {
    total += remaining % 10;
    remaining = Math.floor(remaining / 10);
  }
  return total;
}

const numbers = [123, 45, 7];
console.log("Step 1 - numbers ->", numbers);
console.log("Step 2 - digit sums, string route ->", numbers.map(digitSumWithString));
console.log("Step 3 - digit sums, math route ->", numbers.map(digitSumWithMath));

// Walk one number through the arithmetic route:
let trace = 123;
while (trace > 0) {
  console.log("Step 4 - last digit of " + trace + " ->", trace % 10);
  trace = Math.floor(trace / 10);
}

const withNegatives = [-99, 0, 1000, -7];
console.log("Step 5 - tricky inputs ->", withNegatives);
console.log("Step 6 - string route ->", withNegatives.map(digitSumWithString));
console.log("Step 7 - math route ->", withNegatives.map(digitSumWithMath));

// What happens if you forget Math.abs on the string route:
const naiveNegative = String(-12).split("").reduce(function (runningSum, currentCharacter) {
  return runningSum + Number(currentCharacter);
}, 0);
console.log("Step 8 - forgetting Math.abs on -12 ->", naiveNegative);

// A decimal input, handled because the filter drops the dot:
console.log("Step 9 - digit sum of 12.34 ->", digitSumWithString(12.34));

console.log("Step 10 - empty array ->", [].map(digitSumWithString));

// Digital root: keep summing until a single digit is left.
function digitalRoot(wholeNumber) {
  let current = Math.abs(wholeNumber);
  while (current > 9) {
    current = digitSumWithMath(current);
  }
  return current;
}
console.log("Step 11 - digital roots of [9875, 123] ->", [9875, 123].map(digitalRoot));

// ---- OUTPUT ----
// Step 1 - numbers -> [ 123, 45, 7 ]
// Step 2 - digit sums, string route -> [ 6, 9, 7 ]
// Step 3 - digit sums, math route -> [ 6, 9, 7 ]
// Step 4 - last digit of 123 -> 3
// Step 4 - last digit of 12 -> 2
// Step 4 - last digit of 1 -> 1
// Step 5 - tricky inputs -> [ -99, 0, 1000, -7 ]
// Step 6 - string route -> [ 18, 0, 1, 7 ]
// Step 7 - math route -> [ 18, 0, 1, 7 ]
// Step 8 - forgetting Math.abs on -12 -> NaN
// Step 9 - digit sum of 12.34 -> 10
// Step 10 - empty array -> []
// Step 11 - digital roots of [9875, 123] -> [ 2, 6 ]

// ---- ANSWER ----
// map each number through String(Math.abs(n)).split("") summed as numbers, or the
// %10 / Math.floor(/10) loop. Without Math.abs a minus sign gives NaN.
