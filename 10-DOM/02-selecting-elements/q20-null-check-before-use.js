/* =============================================================
   10-DOM / 02-selecting-elements / Q20
   ============================================================= */

// ---- QUESTION ----
// What are the safe patterns for using an element that may not exist?

// ---- BEKKHA (Bangla) ----
// Tinte common pattern:
// 1) if (el) { ... }  -> sob theke sposhto.
// 2) if (!el) return; -> early exit, nesting kome.
// 3) el?.classList.add("x") -> ek line, kintu chup kore kichu na kora.
// Trap: pattern 3 bug lukiye felte pare - element na thakleo error dey na.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  function highlightIfPresent(selectorText) {
    const targetElement = document.querySelector(selectorText);
    if (!targetElement) {
      console.log("Nei, skip:", selectorText);
      return;
    }
    targetElement.classList.add("active");
    console.log("Highlight holo:", selectorText);
  }

  highlightIfPresent("#outputBox");
  highlightIfPresent("#doesNotExist");

  document.querySelector("#alsoMissing")?.classList.add("active");
  console.log("Optional chaining-e error hoy ni, kintu kichu-o hoy ni.");
}

// ---- OUTPUT ----
// Browser: #outputBox-er background holud hobe (.active class).
// Console: Highlight holo: #outputBox
//          Nei, skip: #doesNotExist
//          Optional chaining-e error hoy ni, kintu kichu-o hoy ni.

// ---- UTTOR (short answer) ----
// if-guard / early return / "?." - tinta-i safe, kintu "?." bug lukate pare.
