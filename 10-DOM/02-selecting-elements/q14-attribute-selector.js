/* =============================================================
   10-DOM / 02-selecting-elements / Q14
   ============================================================= */

// ---- QUESTION ----
// How do you select elements using attribute selectors like `[type="checkbox"]`?

// ---- BEKKHA (Bangla) ----
// CSS attribute selector querySelector-eo kaj kore:
// [type="email"], [disabled], [href^="https"], [alt$="e"].
// Form niye kaj korte eta khub kaje lage - alada class deoar dorkar nei.
// Trap: value-te space thakle quote lagbe.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  const emailInputElement = document.querySelector('input[type="email"]');
  console.log("Email input id:", emailInputElement.id);

  const radioInputList = document.querySelectorAll('input[name="plan"]');
  console.log("Radio koyta:", radioInputList.length);

  const httpsLinkList = document.querySelectorAll('a[href^="https"]');
  console.log("https link koyta:", httpsLinkList.length);

  const placeholderInputList = document.querySelectorAll("input[placeholder]");
  console.log("Placeholder ache emon input:", placeholderInputList.length);
}

// ---- OUTPUT ----
// Console: Email input id: emailInput
//          Radio koyta: 2
//          https link koyta: 1
//          Placeholder ache emon input: 1

// ---- UTTOR (short answer) ----
// [attr], [attr="value"], [attr^="start"] - CSS attribute selector JS-eo chole.
