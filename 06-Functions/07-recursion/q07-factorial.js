/* =============================================================
   06-Functions / 07-recursion / Q07
   ============================================================= */

// ---- QUESTION ----
// Write a recursive factorial function and print the factorial of 0 through 6.

// ---- BEKKHA (Bangla) ----
// Factorial er definition nijei recursive: n! = n * (n-1)!, ar 0! = 1.
// Tai base case `currentNumber <= 1` hole 1 return kori, noile multiply kori.
// 0 ar 1 dutoi 1 return kore, tai `<= 1` likhle dutoi ek sathe handle hoy.
// WHY: math definition sorasori code e translate hoy, eta recursion er sobcheye boro subidha.
// Common bug: base case shudhu `=== 1` likhle factorial(0) infinite recursion e chole jay.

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

// ---- UTTOR (short answer) ----
// factorialOf(n) = n * factorialOf(n-1), base case n <= 1 -> 1.
// `<= 1` na likhe `=== 1` likhle 0 er jonno bhenge jay.
