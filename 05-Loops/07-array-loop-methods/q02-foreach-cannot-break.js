/* =============================================================
   05-Loops / 07-array-loop-methods / Q02
   ============================================================= */

// ---- QUESTION ----
// Can you stop a forEach loop early with break or return?

// ---- BEKKHA (Bangla) ----
// Na. forEach-er bhitore break likhle SyntaxError hoy, karon break shudhu
// real loop-er bhitore chole. Ar return likhle shudhu SEI callback-tai
// sesh hoy, puro loop cholte thake — mane "continue"-r moto kaj kore.
// Early exit dorkar hole for...of + break, ba some() / find() use koro.

// ---- CODE ----
const numberList = [1, 2, 3, 4, 5];

// return = shudhu ek bar skip, loop thame na
numberList.forEach((currentNumber) => {
  if (currentNumber === 3) return;
  console.log("forEach dekhchhe:", currentNumber);
});

// Sotti thamate hole for...of
for (const currentNumber of numberList) {
  if (currentNumber === 3) break;
  console.log("for...of dekhchhe:", currentNumber);
}

// ---- OUTPUT ----
// forEach dekhchhe: 1
// forEach dekhchhe: 2
// forEach dekhchhe: 4
// forEach dekhchhe: 5
// for...of dekhchhe: 1
// for...of dekhchhe: 2

// ---- UTTOR (short answer) ----
// forEach thamano jay na; return = continue. Break dorkar hole for...of use koro.
