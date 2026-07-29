/* =============================================================
   10-DOM / 01-dom-introduction / Q15
   ============================================================= */

// ---- QUESTION ----
// Why does selecting an element sometimes return `null` even though the element exists in the HTML?

// ---- BEKKHA (Bangla) ----
// Karon script-ta oi element-er AGE run hoyeche. Sei muhurte element
// ekhono DOM-e ashe ni, tai selector null dey.
// Fix: script body-r sesh-e rakho, ba defer dao, ba DOMContentLoaded-er
// bhitore code rakho.
// Trap: null-er upor .textContent boshale TypeError, page-er baki JS-o thome jay.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  const notYetInPageElement = document.getElementById("futureBox");
  console.log("Ekhono nei emon element:", notYetInPageElement);

  if (notYetInPageElement === null) {
    console.log("null pele age check koro, tarpor use koro.");
  } else {
    notYetInPageElement.textContent = "Paoa gelo";
  }

  const realElement = document.getElementById("outputBox");
  realElement.textContent = "Ei element ta ache, tai safe.";
}

// ---- OUTPUT ----
// Browser: #outputBox-er lekha bodle "Ei element ta ache, tai safe." hobe.
// Console: Ekhono nei emon element: null
//          null pele age check koro, tarpor use koro.

// ---- UTTOR (short answer) ----
// Script element-er age chelele DOM-e element thake na -> null; defer ba
// body-r sesh-e rakhle thik hoy.
