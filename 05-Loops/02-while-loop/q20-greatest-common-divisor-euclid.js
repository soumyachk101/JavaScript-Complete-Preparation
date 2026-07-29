/* =============================================================
   05-Loops / 02-while-loop / Q20
   ============================================================= */

// ---- QUESTION ----
// How do you find the greatest common divisor of two numbers with the Euclidean
// algorithm and a while loop?

// ---- EXPLANATION ----
// The Euclidean algorithm rests on one fact: the divisors shared by two numbers
// are the same as those shared by the smaller number and the remainder of the
// division. So replace the pair with (smaller, remainder) again and again.
// The remainder shrinks every pass, so it must reach zero; at that point the
// other number is the greatest common divisor.
// The number of passes is not predictable from the inputs, which is exactly the
// situation a while loop is built for.

// ---- CODE ----
function greatestCommonDivisor(firstNumber, secondNumber) {
  let largerValue = Math.abs(firstNumber);
  let smallerValue = Math.abs(secondNumber);

  while (smallerValue !== 0) {
    const remainderValue = largerValue % smallerValue;
    console.log("  " + largerValue + " % " + smallerValue + " = " + remainderValue);
    largerValue = smallerValue;
    smallerValue = remainderValue;
  }

  return largerValue;
}

console.log("gcd(48, 18) =", greatestCommonDivisor(48, 18));
console.log("gcd(270, 192) =", greatestCommonDivisor(270, 192));
console.log("gcd(13, 7) =", greatestCommonDivisor(13, 7));

// ---- OUTPUT ----
//   48 % 18 = 12
//   18 % 12 = 6
//   12 % 6 = 0
// gcd(48, 18) = 6
//   270 % 192 = 78
//   192 % 78 = 36
//   78 % 36 = 6
//   36 % 6 = 0
// gcd(270, 192) = 6
//   13 % 7 = 6
//   7 % 6 = 1
//   6 % 1 = 0
// gcd(13, 7) = 1

// ---- ANSWER ----
// Loop while the second value is not zero, replacing the pair with
// (second, first % second); the last non-zero value is the divisor.
