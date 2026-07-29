/* =============================================================
   05-Loops / 01-for-loop / Q22
   ============================================================= */

// ---- QUESTION ----
// Count how many numbers between 1 and 20 are divisible by 3.

// ---- BEKKHA (Bangla) ----
// Counter variable baire, loop-e if diye shorto milie counter barao.
// % (modulus) baki (remainder) dey — 0 mane purota bhag jay.

// ---- CODE ----
let divisibleCount = 0;
const foundNumbers = [];

for (let number = 1; number <= 20; number++) {
  if (number % 3 === 0) {
    divisibleCount++;
    foundNumbers.push(number);
  }
}

console.log("koyta:", divisibleCount);
console.log("kon gulo:", foundNumbers);

// ---- OUTPUT ----
// koyta: 6
// kon gulo: [ 3, 6, 9, 12, 15, 18 ]

// ---- UTTOR (short answer) ----
// if (number % 3 === 0) counter++ — uttor 6.
