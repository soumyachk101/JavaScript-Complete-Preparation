/* =============================================================
   05-Loops / 01-for-loop / Q11
   ============================================================= */

// ---- QUESTION ----
// How do you make a loop that skips numbers — for example, only even numbers?

// ---- BEKKHA (Bangla) ----
// Duita upay:
//   1) update-e += 2 dao (faster, direct)
//   2) 1 kore barao kintu bhitore if diye filter koro
// Duitoi eki output dey. Prothom ta kom iteration cholé.

// ---- CODE ----
console.log("Upay 1: step 2");
for (let evenNumber = 2; evenNumber <= 10; evenNumber += 2) {
  console.log("  even:", evenNumber);
}

console.log("Upay 2: if diye filter");
for (let number = 1; number <= 10; number++) {
  if (number % 2 !== 0) continue;
  console.log("  even:", number);
}

// ---- OUTPUT ----
// Upay 1: step 2
//   even: 2 ... even: 10
// Upay 2: if diye filter
//   even: 2 ... even: 10

// ---- UTTOR (short answer) ----
// Update-e += 2 dao, othoba bhitore if/continue diye filter koro.
