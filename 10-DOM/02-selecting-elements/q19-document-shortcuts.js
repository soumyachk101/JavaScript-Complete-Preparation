/* =============================================================
   10-DOM / 02-selecting-elements / Q19
   ============================================================= */

// ---- QUESTION ----
// What are `document.forms`, `document.images` and `document.links` shortcuts?

// ---- EXPLANATION ----
// Older but still useful shortcut collections:
// document.forms, document.images, document.links, document.scripts.
// A form can be grabbed directly by its name or id: document.forms.signupForm.
// Trap: these are LIVE collections, and modern code mostly uses querySelector instead.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  console.log("Number of forms:", document.forms.length);
  console.log("Number of images:", document.images.length);
  console.log("Number of links:", document.links.length);

  const signupFormElement = document.forms.signupForm;
  console.log("Form's id:", signupFormElement.id);
  console.log("Controls inside the form:", signupFormElement.elements.length);
  console.log("Input by name:", signupFormElement.elements.userName.type);
}

// ---- OUTPUT ----
// Console: Number of forms: 1
//          Number of images: 3
//          Number of links: 1
//          Form's id: signupForm
//          Controls inside the form: around 10
//          Input by name: text

// ---- ANSWER ----
// document.forms / images / links are live shortcut collections; form.elements gives inputs by name.
