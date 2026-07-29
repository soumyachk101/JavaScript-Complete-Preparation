/* =============================================================
   04-Conditionals / 04-ternary-operator / Q18
   ============================================================= */

// ---- QUESTION ----
// Can you put multiple statements, or a statement like `let`, inside a branch of
// a ternary operator?

// ---- BEKKHA (Bangla) ----
// Na. Ternary-r branch-e sudhu expression bose, statement bose na.
// let, const, if, for, return -- egulo statement, tai SyntaxError hobe.
// Ei error parse-time-e hoy, tai normal try / catch dhorte pare na.
// Niche eval() diye string hisebe cholano hoyeche jate file clean run kore.

// ---- CODE ----
const badCode = 'const orderStatus = true ? let temporaryValue = 1 : 2;';
try {
  eval(badCode);
} catch (caughtError) {
  console.log("bad code:", badCode);
  console.log("error name:", caughtError.name);
}

// Right way: statement lagle if / else use koro
const isPaid = true;
let orderStatus;
if (isPaid) {
  const paymentNote = "payment received";
  orderStatus = "confirmed (" + paymentNote + ")";
} else {
  orderStatus = "pending";
}
console.log("orderStatus =", orderStatus);

// ---- OUTPUT ----
// bad code: const orderStatus = true ? let temporaryValue = 1 : 2;
// error name: SyntaxError
// orderStatus = confirmed (payment received)

// ---- UTTOR (short answer) ----
// Ternary-r branch-e sudhu expression bose, statement noy -> SyntaxError.
// Ekadhik statement lagle if / else use koro.
