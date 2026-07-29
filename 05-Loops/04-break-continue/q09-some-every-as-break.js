/* =============================================================
   05-Loops / 04-break-continue / Q09
   ============================================================= */

// ---- QUESTION ----
// How do `some()` and `every()` short-circuit like break?

// ---- EXPLANATION ----
// some()  -> stops as soon as it finds the first true (doesn't check the rest)
// every() -> stops as soon as it finds the first false
// A counter below proves how many elements were actually checked.

// ---- CODE ----
const numberList = [1, 2, 3, 4, 5];

let someCheckCount = 0;
const hasBigNumber = numberList.some(function (currentNumber) {
  someCheckCount++;
  return currentNumber > 2;
});

let everyCheckCount = 0;
const allPositive = numberList.every(function (currentNumber) {
  everyCheckCount++;
  return currentNumber > 3;
});

console.log("some result:", hasBigNumber, "| elements checked:", someCheckCount);
console.log("every result:", allPositive, "| elements checked:", everyCheckCount);

// ---- OUTPUT ----
// some result: true | elements checked: 3
// every result: false | elements checked: 1

// ---- ANSWER ----
// some stops at the first true, every stops at the first false — like break.
