/* =============================================================
   06-Functions / 01-function-basics / Q20
   ============================================================= */

// ---- QUESTION ----
// If the same function name is declared twice in one scope, which one runs?

// ---- BEKKHA (Bangla) ----
// Eki scope-e duibar `function sameName()` likhle JavaScript kono error dey na -
// sesh-er declaration ta age-r ta-ke chupchap replace kore dey.
// Karon hoisting-e dutoi uporey othe, ar pore-r ta jitay.
// Ei jonno-i boro file-e copy-paste kore duibar function likhle
// puronota "kaj korche na" mone hoy - asole ota overwrite hoye geche.
// `const` diye korle at least SyntaxError pawa jeto - tai const beshi safe.

// ---- CODE ----
function sendNotification(messageText) {
  return "PURONO version: " + messageText;
}

function sendNotification(messageText) {
  return "NOTUN version: " + messageText;
}

console.log(sendNotification("order shipped"));

let deliveryCharge = function () {
  return 40;
};

console.log("age ->", deliveryCharge());

deliveryCharge = function () {
  return 0;
};

console.log("pore ->", deliveryCharge());

// ---- OUTPUT ----
// NOTUN version: order shipped
// age -> 40
// pore -> 0

// ---- UTTOR (short answer) ----
// Sesh-er declaration jitay, kono warning chhara age-rta overwrite hoye jay.
