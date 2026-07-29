/* =============================================================
   05-Loops / 08-practice-problems / Q02
   ============================================================= */

// ---- QUESTION ----
// Print 1 to 15: "Fizz" for multiples of 3, "Buzz" for 5, "FizzBuzz" for both.

// ---- BEKKHA (Bangla) ----
// Ei problem-er asol test hocche ORDER. 15 both 3 ar 5 diye bhag jay, tai
// 15-er check SOB AGE korte hobe. Age "% 3" check korle 15-o shudhu Fizz
// dekhabe — eta classic interview trap. && diye dutoi ek shathe check
// korlei kaj sesh.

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

// ---- UTTOR (short answer) ----
// Dui shorto-r check age likhte hobe, na hole 15 shudhu Fizz dekhabe.
