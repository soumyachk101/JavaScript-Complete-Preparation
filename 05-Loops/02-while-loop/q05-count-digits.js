/* =============================================================
   05-Loops / 02-while-loop / Q05
   ============================================================= */

// ---- QUESTION ----
// Count how many digits a number has, using a while loop.

// ---- BEKKHA (Bangla) ----
// Number-ke bar bar 10 diye bhag koro (Math.floor niye), joto bar bhag korle
// 0 hoy toto ta digit.
// Ekhane while perfect — koto bar loop hobe seta age theke jana nei.
// 0-er khetre alada check lagbe, na hole 0 uttor ashbe.

// ---- CODE ----
function countDigits(inputNumber) {
  let remainingNumber = Math.abs(inputNumber);
  if (remainingNumber === 0) return 1;

  let digitCount = 0;
  while (remainingNumber > 0) {
    remainingNumber = Math.floor(remainingNumber / 10);
    digitCount++;
  }
  return digitCount;
}

console.log("12345 ->", countDigits(12345));
console.log("7 ->", countDigits(7));
console.log("0 ->", countDigits(0));
console.log("-450 ->", countDigits(-450));

// ---- OUTPUT ----
// 12345 -> 5
// 7 -> 1
// 0 -> 1
// -450 -> 3

// ---- UTTOR (short answer) ----
// while (n > 0) { n = Math.floor(n / 10); count++; } — 0-er jonno alada check.
