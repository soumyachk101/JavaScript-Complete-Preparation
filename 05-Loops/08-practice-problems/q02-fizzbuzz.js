/* =============================================================
   05-Loops / 08-practice-problems / Q02
   ============================================================= */

// ---- QUESTION ----
// Print 1 to 15: "Fizz" for multiples of 3, "Buzz" for 5, "FizzBuzz" for both.

// ---- EXPLANATION ----
// The real test in this problem is ORDER. 15 is divisible by both 3 and 5,
// so the check for 15 must come FIRST. Checking "% 3" first would make 15
// show only Fizz — this is a classic interview trap. Checking both with &&
// at once solves it.

// ---- CODE ----
for (let currentNumber = 1; currentNumber <= 15; currentNumber++) {
  if (currentNumber % 3 === 0 && currentNumber % 5 === 0) {
    console.log("FizzBuzz");
  } else if (currentNumber % 3 === 0) {
    console.log("Fizz");
  } else if (currentNumber % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(currentNumber);
  }
}

// ---- OUTPUT ----
// 1
// 2
// Fizz
// 4
// Buzz
// Fizz
// 7
// 8
// Fizz
// Buzz
// 11
// Fizz
// 13
// 14
// FizzBuzz

// ---- ANSWER ----
// The combined check must come first, otherwise 15 would show only Fizz.
