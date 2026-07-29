/* =============================================================
   10-DOM / 08-forms-and-practice / Q13
   ============================================================= */

// ---- QUESTION ----
// How do you show a live character counter under a textarea?

// ---- EXPLANATION ----
// The "input" event fires on every keystroke, paste and delete — unlike
// "change", which only fires when the field loses focus.
// So listen for "input" and rewrite the counter text each time.
// Read the limit from the element's own `maxLength` property instead of
// hard-coding it, so the HTML stays the single source of truth.
// Setting `.value` from code does not fire "input", so update once at the start.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const bioInputElement = document.getElementById("bioInput");
  const charCounterElement = document.getElementById("charCounter");
  const maxCharacters = bioInputElement.maxLength;

  function refreshCounter() {
    const usedCharacters = bioInputElement.value.length;
    charCounterElement.textContent = usedCharacters + " / " + maxCharacters;
    console.log("counter:", charCounterElement.textContent);
  }

  bioInputElement.addEventListener("input", refreshCounter);

  refreshCounter();
  bioInputElement.value = "Loves the DOM, and now counts characters.";
  bioInputElement.dispatchEvent(new Event("input"));
}

// ---- OUTPUT ----
// Browser: the bio text grows and the counter under it reads "40 / 120";
//          typing in the box updates it on every key.
// Console: counter: 14 / 120
//          counter: 40 / 120

// ---- ANSWER ----
// Listen for "input" and write `value.length + " / " + maxLength` into the counter.
