/* =============================================================
   06-Functions / 07-recursion / Q16
   ============================================================= */

// ---- QUESTION ----
// What is mutual recursion, and how do you write isEven and isOdd so that each one calls the other?

// ---- EXPLANATION ----
// Mutual recursion is when two functions call each other instead of calling themselves.
// isEven(n) is true when isOdd(n - 1) is true, and isOdd(n) is true when isEven(n - 1) is true.
// Both need their own base case: 0 is even and 0 is not odd, otherwise the pair never stops.
// WHY: it shows recursion is really about shrinking the problem, not about a function calling itself.
// Common trap: giving only one of the two a base case - the other keeps bouncing back and blows the stack.

// ---- CODE ----
function isEvenNumber(inputNumber) {
  if (inputNumber === 0) {
    return true;
  }
  return isOddNumber(inputNumber - 1);
}

function isOddNumber(inputNumber) {
  if (inputNumber === 0) {
    return false;
  }
  return isEvenNumber(inputNumber - 1);
}

const numbersToTest = [0, 1, 4, 7];
for (const numberValue of numbersToTest) {
  console.log(numberValue + " -> even? " + isEvenNumber(numberValue) + ", odd? " + isOddNumber(numberValue));
}

// a second classic pair: strip "ab" pairs by bouncing between two readers
function readLetterA(remainingText) {
  if (remainingText.length === 0) {
    return true;
  }
  return remainingText[0] === "a" && readLetterB(remainingText.slice(1));
}

function readLetterB(remainingText) {
  if (remainingText.length === 0) {
    return false;
  }
  return remainingText[0] === "b" && readLetterA(remainingText.slice(1));
}

console.log("'abab' is a repeated ab pattern ->", readLetterA("abab"));
console.log("'aba' is a repeated ab pattern ->", readLetterA("aba"));

// ---- OUTPUT ----
// 0 -> even? true, odd? false
// 1 -> even? false, odd? true
// 4 -> even? true, odd? false
// 7 -> even? false, odd? true
// 'abab' is a repeated ab pattern -> true
// 'aba' is a repeated ab pattern -> false

// ---- ANSWER ----
// Mutual recursion is two functions calling each other, each shrinking the input.
// Every function in the cycle needs its own base case or the recursion never ends.
