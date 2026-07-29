/* =============================================================
   04-Conditionals / 01-if-basics / Q18
   ============================================================= */

// ---- QUESTION ----
// How can an arithmetic expression such as the remainder operator `%` be
// used to build an `if` condition for even and odd numbers?

// ---- BEKKHA (Bangla) ----
// % (remainder / modulo) bhag korar por ja pore thake seta dey.
// orderNumber % 2 === 0 mane even, !== 0 mane odd.
// Notice: % nijei condition noy, seta ekta number dey - tarpor compare kori.
// Chaile shortcut-eo lekha jay: if (orderNumber % 2) - karon 1 truthy, 0 falsy.
// Kintu === 0 likhle code porte onek soja, tai beginner-der jonno seta i bhalo.

// ---- CODE ----
const orderNumber = 7;
const totalItems = 12;

console.log("orderNumber =", orderNumber);
console.log("orderNumber % 2 ->", orderNumber % 2);

if (orderNumber % 2 === 0) {
  console.log("Ei line chhapbe na, 7 even noy");
}

if (orderNumber % 2 !== 0) {
  console.log("orderNumber ekta odd number");
}

console.log("totalItems % 3 ->", totalItems % 3);

if (totalItems % 3 === 0) {
  console.log("totalItems ke 3 diye poripurno bhag kora jay");
}

if (orderNumber % 2) {
  console.log("Truthy shortcut: 1 truthy, tai odd dhora porlo");
}

// ---- OUTPUT ----
// orderNumber = 7
// orderNumber % 2 -> 1
// orderNumber ekta odd number
// totalItems % 3 -> 0
// totalItems ke 3 diye poripurno bhag kora jay
// Truthy shortcut: 1 truthy, tai odd dhora porlo

// ---- UTTOR (short answer) ----
// % remainder dey, seta compare kore condition banano hoy: x % 2 === 0 -> even.
// x % 2 sudhu likhleo cholé, karon 1 truthy ar 0 falsy.
