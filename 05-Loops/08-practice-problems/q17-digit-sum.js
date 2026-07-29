/* =============================================================
   05-Loops / 08-practice-problems / Q17
   ============================================================= */

// ---- QUESTION ----
// Find the sum of the digits of a number.

// ---- BEKKHA (Bangla) ----
// Dui upay. Math upay: % 10 diye sesh digit nao, tarpor Math.floor(n / 10)
// diye seta feled dao, 0 na hoya porjonto. Trap: Math.floor bhule gele
// n dashomik hoye infinite loop hobe. String upay: String(n).split("")
// kore map(Number) — porte sohoj, kintu negative ba "." thakle bhenge jabe.

// ---- CODE ----
let remainingNumber = 4926;
let digitSum = 0;
while (remainingNumber > 0) {
  const lastDigit = remainingNumber % 10;
  digitSum += lastDigit;
  remainingNumber = Math.floor(remainingNumber / 10);
  console.log("Digit:", lastDigit, "| baki:", remainingNumber);
}

console.log("Math diye digit sum:", digitSum);

const stringSum = String(4926)
  .split("")
  .reduce((runningTotal, currentDigit) => runningTotal + Number(currentDigit), 0);
console.log("String diye digit sum:", stringSum);

// ---- OUTPUT ----
// Digit: 6 | baki: 492
// Digit: 2 | baki: 49
// Digit: 9 | baki: 4
// Digit: 4 | baki: 0
// Math diye digit sum: 21
// String diye digit sum: 21

// ---- UTTOR (short answer) ----
// n % 10 diye digit nao, Math.floor(n / 10) diye choto koro — floor bhulo na.
