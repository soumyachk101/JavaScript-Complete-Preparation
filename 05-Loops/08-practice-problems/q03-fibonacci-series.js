/* =============================================================
   05-Loops / 08-practice-problems / Q03
   ============================================================= */

// ---- QUESTION ----
// Print the first 10 Fibonacci numbers using a loop.

// ---- BEKKHA (Bangla) ----
// Fibonacci-te protita number = ager duita-r jog. Tai duita variable
// lage: previousNumber ar currentNumber. Swap korar somoy trap ache — age
// currentNumber-ke bodle felle purano value hariye jabe. Tai temporary
// variable rakho (ba destructuring diye ek line-e swap koro).

// ---- CODE ----
let previousNumber = 0;
let currentNumber = 1;
const fibonacciList = [];

for (let stepCount = 0; stepCount < 10; stepCount++) {
  fibonacciList.push(previousNumber);
  const nextNumber = previousNumber + currentNumber;
  previousNumber = currentNumber;
  currentNumber = nextNumber;
}

console.log("Fibonacci list:", fibonacciList.join(", "));
console.log("Sesh number:", fibonacciList[fibonacciList.length - 1]);

// ---- OUTPUT ----
// Fibonacci list: 0, 1, 1, 2, 3, 5, 8, 13, 21, 34
// Sesh number: 34

// ---- UTTOR (short answer) ----
// Duita variable rakho ar swap-er age purano value temp-e rakho.
