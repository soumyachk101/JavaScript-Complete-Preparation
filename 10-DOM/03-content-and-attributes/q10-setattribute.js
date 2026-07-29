/* =============================================================
   10-DOM / 03-content-and-attributes / Q10
   ============================================================= */

// ---- QUESTION ----
// How do you add or change an attribute with `setAttribute`?

// ---- BEKKHA (Bangla) ----
// setAttribute("nam", "value") attribute thakle bodlay, na thakle notun banay.
// Value string na hole browser nijei string-e convert kore.
// Accessibility attribute (aria-label, role) boshate eta khub common.
// Trap: class boshate setAttribute("class", ...) purano class muche dey -
// tar cheye classList.add bhalo.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  const cardButtonElement = document.getElementById("cardButton");

  cardButtonElement.setAttribute("title", "Ei button e click koro");
  cardButtonElement.setAttribute("aria-label", "Card action button");
  cardButtonElement.setAttribute("data-clicks", 0);

  console.log("title:", cardButtonElement.getAttribute("title"));
  console.log("aria-label:", cardButtonElement.getAttribute("aria-label"));
  console.log("data-clicks type:", typeof cardButtonElement.getAttribute("data-clicks"));
  console.log("Ekhon-er markup:", cardButtonElement.outerHTML.slice(0, 70));
}

// ---- OUTPUT ----
// Browser: card-er button-e mouse rakhle tooltip "Ei button e click koro" ashbe.
// Console: title: Ei button e click koro
//          aria-label: Card action button
//          data-clicks type: string
//          Ekhon-er markup: <button class="card-button" id="cardButton" title="Ei button

// ---- UTTOR (short answer) ----
// setAttribute(nam, value) attribute set/update kore, value string hoye jay.
