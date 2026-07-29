/* =============================================================
   04-Conditionals / 05-switch-statement / Q09
   ============================================================= */

// ---- QUESTION ----
// What happens if no case matches and there is no `default` clause?

// ---- BEKKHA (Bangla) ----
// Kichhui hoy na. Switch chup kore skip kore porer line-e chole jay.
// Kono error hoy na, kono warning-o pabe na -> silent bug er risk.
// Variable assign korar jonno switch use korle seta undefined theke jay.
// Tai default rakha ba porey ekta check kora nirapod.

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
console.log("kono case match koreni, default-o nei -> kichhui cholé ni");

if (paymentFee === undefined) {
  console.log("undefined dhora porlo -> fallback fee set korchi");
  paymentFee = 50;
}
console.log("final paymentFee =", paymentFee);

// ---- OUTPUT ----
// PLACEHOLDER

// ---- UTTOR (short answer) ----
// Match na hole ar default na thakle switch chupchap kichhu na kore ber hoy.
// Error hoy na, tai variable undefined theke jete pare.
