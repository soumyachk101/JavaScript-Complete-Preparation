/* =============================================================
   10-DOM / 03-content-and-attributes / Q01
   ============================================================= */

// ---- QUESTION ----
// How do you read and change the text of an element with `textContent`?

// ---- BEKKHA (Bangla) ----
// textContent element-er bhitorer SOB text dey (hidden text soho), ar
// set korle bhitorer sob kichu muche notun text bosay.
// Eta druto ar SAFE - je text-i dao, seta text hishebei dekhabe, tag hishebe noy.
// Trap: set korle bhitorer child element gulo-o hariye jay.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  const cardTitleElement = document.querySelector(".card-title");
  console.log("Age:", cardTitleElement.textContent);

  cardTitleElement.textContent = "Notun Title";
  console.log("Pore:", cardTitleElement.textContent);

  const productCardElement = document.getElementById("productCard");
  console.log("Card-er sob text ek sathe:", productCardElement.textContent.trim().slice(0, 30));
}

// ---- OUTPUT ----
// Browser: card-er heading bodle "Notun Title" hobe.
// Console: Age: Product Card
//          Pore: Notun Title
//          Card-er sob text ek sathe: Notun Title
//          Ei text-ta que...

// ---- UTTOR (short answer) ----
// textContent = bhitorer sob text porhe/bosay, ar set korle purano content muche jay.
