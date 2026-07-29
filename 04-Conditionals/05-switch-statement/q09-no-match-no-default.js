/* =============================================================
   04-Conditionals / 05-switch-statement / Q09
   ============================================================= */

// ---- QUESTION ----
// What happens if no case matches and there is no `default` clause?

// ---- EXPLANATION ----
// Nothing happens. The switch silently skips to the line after it.
// No error occurs, and there's no warning either -> this risks a silent bug.
// If a switch is used to assign a variable, it stays undefined.
// So it's safer to keep a default or do a check afterward.

// ---- CODE ----
const paymentMethod = "crypto";
let paymentFee;

switch (paymentMethod) {
  case "card":
    paymentFee = 20;
    break;
  case "cash":
    paymentFee = 0;
    break;
}

console.log("paymentMethod =", paymentMethod);
console.log("paymentFee =", paymentFee);
console.log("no case matched, and there's no default -> nothing ran");

if (paymentFee === undefined) {
  console.log("caught it as undefined -> setting a fallback fee");
  paymentFee = 50;
}
console.log("final paymentFee =", paymentFee);

// ---- OUTPUT ----
// paymentMethod = crypto
// paymentFee = undefined
// no case matched, and there's no default -> nothing ran
// caught it as undefined -> setting a fallback fee
// final paymentFee = 50

// ---- ANSWER ----
// If nothing matches and there's no default, the switch exits quietly, doing nothing.
// No error occurs, so a variable can be left as undefined.
