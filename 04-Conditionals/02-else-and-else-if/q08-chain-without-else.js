/* =============================================================
   04-Conditionals / 02-else-and-else-if / Q08
   ============================================================= */

// ---- QUESTION ----
// What happens when an `if / else if` chain has no final `else` and none of
// the conditions are true?

// ---- BEKKHA (Bangla) ----
// else na thakle ar kono condition match na korle EKDOM kichui cholé na.
// JS kono error dey na, chup kore chain-er por-er line-e chole jay.
// Ei "silent nothing" beginner-der jonno sob theke birokti-kor bug.
// Ekhane deliveryStatus ekta unknown value, tai kono message-i chhapbe na.
// Proof hisebe ekta flag variable rakhlam, seta unchanged theke jay.

// ---- CODE ----
const deliveryStatus = "returned";
console.log("deliveryStatus =", deliveryStatus);

let messageShown = false;

if (deliveryStatus === "pending") {
  messageShown = true;
  console.log("Order pending ache");
} else if (deliveryStatus === "shipped") {
  messageShown = true;
  console.log("Order pathano hoyeche");
} else if (deliveryStatus === "delivered") {
  messageShown = true;
  console.log("Order pouche geche");
}

console.log("Chain-er por-er line cholche");
console.log("messageShown =", messageShown);

if (!messageShown) {
  console.log("Kono branch cholé nai, tai else fallback dorkar chilo");
}

// ---- OUTPUT ----
// deliveryStatus = returned
// Chain-er por-er line cholche
// messageShown = false
// Kono branch cholé nai, tai else fallback dorkar chilo

// ---- UTTOR (short answer) ----
// Kono condition match na korle ar else na thakle kichui cholé na, error-o hoy na.
// Tai unknown case dhorte shesh-e ekta else fallback rakha usually nirapod.
