/* =============================================================
   10-DOM / 02-selecting-elements / Q14
   ============================================================= */

// ---- QUESTION ----
// How do you select elements using attribute selectors like `[type="checkbox"]`?

// ---- EXPLANATION ----
// CSS attribute selectors work in querySelector too:
// [type="email"], [disabled], [href^="https"], [alt$="e"].
// This is very useful when working with forms - no need for a separate class.
// Trap: if the value contains a space, you need quotes.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const emailInputElement = document.querySelector('input[type="email"]');
  console.log("Email input id:", emailInputElement.id);

  const radioInputList = document.querySelectorAll('input[name="plan"]');
  console.log("Number of radios:", radioInputList.length);

  const httpsLinkList = document.querySelectorAll('a[href^="https"]');
  console.log("Number of https links:", httpsLinkList.length);

  const placeholderInputList = document.querySelectorAll("input[placeholder]");
  console.log("Inputs with a placeholder:", placeholderInputList.length);
}

// ---- OUTPUT ----
// Console: Email input id: emailInput
//          Number of radios: 2
//          Number of https links: 1
//          Inputs with a placeholder: 1

// ---- ANSWER ----
// [attr], [attr="value"], [attr^="start"] - CSS attribute selectors work in JS too.
