/* =============================================================
   10-DOM / 02-selecting-elements / Q07
   ============================================================= */

// ---- QUESTION ----
// If many elements match, which one does `querySelector` return?

// ---- BEKKHA (Bangla) ----
// Document order-e (upor theke niche) je-ta age ase, sudhu se-ta.
// Beginner-der ekta boro bug: ".task" diye style boshiye bhabe sob item
// bodlabe, kintu sudhu prothom-ta bodlay.
// Sob lage? -> querySelectorAll use koro.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  const oneTaskElement = document.querySelector(".task");
  oneTaskElement.style.color = "crimson";
  console.log("querySelector bodlalo:", oneTaskElement.textContent);

  const allTaskNodeList = document.querySelectorAll(".task");
  console.log("Kintu total match chilo:", allTaskNodeList.length);

  allTaskNodeList.forEach(function (taskItemElement) {
    taskItemElement.style.fontWeight = "bold";
  });
  console.log("querySelectorAll diye sob-ta bold holo.");
}

// ---- OUTPUT ----
// Browser: prothom task item lal hobe, ar tinte task-i bold hobe.
// Console: querySelector bodlalo: Learn selectors
//          Kintu total match chilo: 3
//          querySelectorAll diye sob-ta bold holo.

// ---- UTTOR (short answer) ----
// Sudhu prothom match dey - sob chaile querySelectorAll lagbe.
