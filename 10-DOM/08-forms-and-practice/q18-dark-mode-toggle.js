/* =============================================================
   10-DOM / 08-forms-and-practice / Q18
   ============================================================= */

// ---- QUESTION ----
// How do you build a dark mode toggle with `classList` on the body?

// ---- EXPLANATION ----
// Do not touch `style.backgroundColor` and friends from JavaScript — you would
// have to repeat it for every element and undo it all on the way back.
// Instead put one `.dark-mode` class on `document.body` and let a single CSS
// rule restyle the whole page.
// `classList.toggle` returns true when the class is now present, which is
// exactly what you need to relabel the button.
// The same trick scales to any theme: one class at the top, all styling in CSS.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const themeToggleButtonElement = document.getElementById("themeToggleButton");

  themeToggleButtonElement.addEventListener("click", function () {
    const isDark = document.body.classList.toggle("dark-mode");

    themeToggleButtonElement.textContent = isDark ? "Switch to light mode" : "Toggle dark mode";
    console.log("dark mode on?", isDark);
    console.log("body classes:", document.body.className || "(none)");
  });

  themeToggleButtonElement.click();
}

// ---- OUTPUT ----
// Browser: the page turns dark and the button now reads "Switch to light mode";
//          clicking again goes back to light.
// Console: dark mode on? true
//          body classes: dark-mode

// ---- ANSWER ----
// Toggle one `.dark-mode` class on `document.body` and keep all the colours in CSS.
