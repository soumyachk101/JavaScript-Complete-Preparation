/* =============================================================
   10-DOM / 03-content-and-attributes / Q11
   ============================================================= */

// ---- QUESTION ----
// How do `removeAttribute` and `hasAttribute` work?

// ---- BEKKHA (Bangla) ----
// hasAttribute("disabled") -> true/false, value khali holeo true.
// removeAttribute("disabled") -> attribute-ta puro muche dey.
// Boolean attribute (disabled, checked, required)-er khetre eta jorui:
// setAttribute("disabled", "false") kintu ekhono disabled-i thake!
// Off korte hole removeAttribute lagbe (ba property = false).

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  const submitButtonElement = document.getElementById("submitButton");

  submitButtonElement.setAttribute("disabled", "");
  console.log("disabled ache?", submitButtonElement.hasAttribute("disabled"));
  console.log("Button sotti disabled?", submitButtonElement.disabled);

  submitButtonElement.setAttribute("disabled", "false");
  console.log('"false" boshaleo disabled?', submitButtonElement.disabled);

  submitButtonElement.removeAttribute("disabled");
  console.log("Remove-er por disabled?", submitButtonElement.disabled);
}

// ---- OUTPUT ----
// Browser: Submit button prothome ash-rong (disabled) hobe, sesh-e abar kaj korbe.
// Console: disabled ache? true
//          Button sotti disabled? true
//          "false" boshaleo disabled? true
//          Remove-er por disabled? false

// ---- UTTOR (short answer) ----
// hasAttribute check kore, removeAttribute muche dey; boolean attribute
// "false" likhe off hoy na.
