/* =============================================================
   10-DOM / 03-content-and-attributes / Q05
   ============================================================= */

// ---- QUESTION ----
// Why is putting user input into `innerHTML` a security risk (XSS)?

// ---- BEKKHA (Bangla) ----
// User jodi "<img src=x onerror=alert(1)>" likhe dey, ar tumi seta
// innerHTML-e boshao, browser oi HTML sotti banabe ar onerror code CHALABE.
// Etake XSS bole - attacker tomar page-e nijer JS chalate pare (cookie chori).
// Fix: user text = textContent. innerHTML sudhu tomar nijer likha markup-e.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  const dangerousUserInput = '<img src=x onerror="console.log(\'ATTACKER CODE RAN\')">';
  const outputBoxElement = document.getElementById("outputBox");

  outputBoxElement.innerHTML = dangerousUserInput;
  console.log("innerHTML use korle bhitore img toiri holo:", outputBoxElement.querySelector("img") !== null);

  outputBoxElement.textContent = dangerousUserInput;
  console.log("textContent use korle img toiri holo:", outputBoxElement.querySelector("img") !== null);
  console.log("textContent-e attacker-er code sudhu text hoye thake.");
}

// ---- OUTPUT ----
// Browser: prothome ekta bhanga image icon ashbe (ar console-e "ATTACKER CODE RAN"),
//          tarpor #outputBox-e purota literal text hishebe dekhabe.
// Console: ATTACKER CODE RAN
//          innerHTML use korle bhitore img toiri holo: true
//          textContent use korle img toiri holo: false
//          textContent-e attacker-er code sudhu text hoye thake.

// ---- UTTOR (short answer) ----
// innerHTML user input-ke code banay (XSS); user text sob somoy textContent-e dao.
