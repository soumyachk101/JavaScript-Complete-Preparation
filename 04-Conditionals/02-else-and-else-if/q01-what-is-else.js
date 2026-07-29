/* =============================================================
   04-Conditionals / 02-else-and-else-if / Q01
   ============================================================= */

// ---- QUESTION ----
// What is the `else` block in JavaScript, and when exactly does it run?

// ---- BEKKHA (Bangla) ----
// `else` holo if-er backup rasta. if-er condition false hole else block cholé.
// if ar else duijon-er moddhe thik EKTA block cholbe, kokhono duita noy.
// else-er nijer kono condition thake na, tai else () likhle SyntaxError hoy.
// Beginner trap: sudhu if likhle false case-e kichui hoy na, chup kore skip kore.
// else dile tumi guarantee pao je ekta message sob somoy chhapbe.

// ---- CODE ----
const userAge = 15;
console.log("userAge =", userAge);

if (userAge >= 18) {
  console.log("if block chollo: adult");
} else {
  console.log("else block chollo: minor");
}

const totalPrice = 900;
console.log("totalPrice =", totalPrice);

if (totalPrice >= 1000) {
  console.log("Free delivery paba");
} else {
  console.log("Delivery charge lagbe");
}

console.log("if/else-er por-er line sob somoy cholé");

// ---- OUTPUT ----
// userAge = 15
// else block chollo: minor
// totalPrice = 900
// Delivery charge lagbe
// if/else-er por-er line sob somoy cholé

// ---- UTTOR (short answer) ----
// else block cholé sudhu tokhon jokhon if-er condition false hoy.
// if ar else-er moddhe thik ekta block cholbe, duita kokhono noy.
