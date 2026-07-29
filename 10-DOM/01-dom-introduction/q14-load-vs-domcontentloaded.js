/* =============================================================
   10-DOM / 01-dom-introduction / Q14
   ============================================================= */

// ---- QUESTION ----
// How is the `load` event different from `DOMContentLoaded`?

// ---- BEKKHA (Bangla) ----
// DOMContentLoaded -> sudhu HTML/DOM ready.
// load -> DOM + image + CSS + font, mane SOB resource load sesh.
// Tai load onek deri-te ashe. Image-er width/height mapte hole load lage,
// nahole DOMContentLoaded-i jothesto ar druto.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  const mainImageElement = document.getElementById("mainImage");
  console.log("Ekhon image width:", mainImageElement.width);

  window.addEventListener("load", function () {
    console.log("load fire holo - image-o ready.");
    console.log("Load-er por image width:", mainImageElement.width);
  });

  console.log("Ei line load-er ageei chapa hoy.");
}

// ---- OUTPUT ----
// Console: Ekhon image width: 240 (ba 0, jodi ekhono load na hoy)
//          Ei line load-er ageei chapa hoy.
//          load fire holo - image-o ready.
//          Load-er por image width: 240

// ---- UTTOR (short answer) ----
// DOMContentLoaded = DOM ready; load = image soho sob resource ready.
