/* =============================================================
   06-Functions / 07-recursion / Q07
   ============================================================= */

// ---- QUESTION ----
// Write a recursive factorial function and print the factorial of 0 through 6.

// ---- EXPLANATION ----
// Factorial's definition is itself recursive: n! = n * (n-1)!, and 0! = 1.
// So if the base case `currentNumber <= 1`, we return 1, otherwise we multiply.
// Both 0 and 1 return 1, so writing `<= 1` handles both together.
// WHY: the math definition translates directly into code, this is one of recursion's biggest advantages.
// Common bug: writing the base case as only `=== 1` sends factorial(0) into infinite recursion.

// ---- CODE ----
function factorialOf(currentNumber) {
  if (currentNumber <= 1) {
    return 1;
  }
  return currentNumber * factorialOf(currentNumber - 1);
}

for (let inputNumber = 0; inputNumber <= 6; inputNumber++) {
  console.log("factorialOf(" + inputNumber + ") = " + factorialOf(inputNumber));
}

// ---- OUTPUT ----
// factorialOf(0) = 1
// factorialOf(1) = 1
// factorialOf(2) = 2
// factorialOf(3) = 6
// factorialOf(4) = 24
// factorialOf(5) = 120
// factorialOf(6) = 720

// ---- ANSWER ----
// factorialOf(n) = n * factorialOf(n-1), base case n <= 1 -> 1.
// Writing `=== 1` instead of `<= 1` breaks for 0.
