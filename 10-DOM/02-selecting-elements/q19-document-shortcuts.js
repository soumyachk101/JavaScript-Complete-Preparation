/* =============================================================
   10-DOM / 02-selecting-elements / Q19
   ============================================================= */

// ---- QUESTION ----
// What are `document.forms`, `document.images` and `document.links` shortcuts?

// ---- BEKKHA (Bangla) ----
// Purano kintu ekhono kaje lage emon shortcut collection:
// document.forms, document.images, document.links, document.scripts.
// Form-er nam ba id diye direct dhora jay: document.forms.signupForm.
// Trap: eguli LIVE collection, ar modern code-e mostly querySelector-i use hoy.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  console.log("Form koyta:", document.forms.length);
  console.log("Image koyta:", document.images.length);
  console.log("Link koyta:", document.links.length);

  const signupFormElement = document.forms.signupForm;
  console.log("Form-er id:", signupFormElement.id);
  console.log("Form-er bhitor koyta control:", signupFormElement.elements.length);
  console.log("Name diye input:", signupFormElement.elements.userName.type);
}

// ---- OUTPUT ----
// Console: Form koyta: 1
//          Image koyta: 3
//          Link koyta: 1
//          Form-er id: signupForm
//          Form-er bhitor koyta control: 10 (kachakachi)
//          Name diye input: text

// ---- UTTOR (short answer) ----
// document.forms / images / links holo live shortcut collection; form.elements
// diye name dhore input paoa jay.
