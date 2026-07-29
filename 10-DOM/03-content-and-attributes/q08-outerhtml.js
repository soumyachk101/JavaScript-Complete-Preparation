/* =============================================================
   10-DOM / 03-content-and-attributes / Q08
   ============================================================= */

// ---- QUESTION ----
// How is `outerHTML` different from `innerHTML`?

// ---- BEKKHA (Bangla) ----
// innerHTML = element-er BHITOR-er markup.
// outerHTML = element-ta NIJE soho markup.
// outerHTML-e likhle element-ta nije replace hoye jay - notun element ashe.
// Trap: replace-er por tomar purano variable detached purano element-ke
// dhore rakhe, page-er notun-tar sathe tar kono somporko thake na.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  const cardTextElement = document.querySelector(".card-text");

  console.log("innerHTML:", cardTextElement.innerHTML.slice(0, 30));
  console.log("outerHTML:", cardTextElement.outerHTML.slice(0, 40));

  cardTextElement.outerHTML = '<p class="card-text">Puro tag ta replace holo</p>';

  console.log("Purano variable ekhono page-e?", document.contains(cardTextElement));
  console.log("Page-e ekhon ki ache:", document.querySelector(".card-text").textContent);
}

// ---- OUTPUT ----
// Browser: card-er paragraph bodle "Puro tag ta replace holo" hobe.
// Console: innerHTML: Ei text-ta question gulo bod
//          outerHTML: <p class="card-text">Ei text-ta que
//          Purano variable ekhono page-e? false
//          Page-e ekhon ki ache: Puro tag ta replace holo

// ---- UTTOR (short answer) ----
// innerHTML bhitor bodlay, outerHTML puro tag-take replace kore dey.
