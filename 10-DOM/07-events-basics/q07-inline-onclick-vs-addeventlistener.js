/* =============================================================
   10-DOM / 07-events-basics / Q07
   ============================================================= */

// ---- QUESTION ----
// How does the inline `onclick` attribute differ from `addEventListener`?

// ---- EXPLANATION ----
// onclick (attribute or property) is a single slot: assigning a new function
// overwrites the old one, so an element can only ever have one onclick.
// addEventListener keeps a list, so handlers stack instead of replacing.
// Inline onclick in HTML also mixes behaviour into markup and is blocked by
// a strict Content Security Policy.
// Use addEventListener; keep onclick for quick throwaway experiments.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const inlineButton = document.getElementById("inlineButton");

  console.log("onclick from the HTML attribute:", typeof inlineButton.onclick);

  inlineButton.onclick = function () {
    console.log("First onclick.");
  };
  inlineButton.onclick = function () {
    console.log("Second onclick - the first one is gone.");
  };

  inlineButton.addEventListener("click", function () {
    console.log("addEventListener handler, running as well.");
  });

  inlineButton.click();
}

// ---- OUTPUT ----
// Browser: the Inline button now runs two handlers, not three.
// Console: onclick from the HTML attribute: function
//          Second onclick - the first one is gone.
//          addEventListener handler, running as well.

// ---- ANSWER ----
// onclick holds one handler and overwrites; addEventListener keeps a list of many.
