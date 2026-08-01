/* =============================================================
   11-Events / 08-practice-widgets / Q19
   ============================================================= */

// ---- QUESTION ----
// How do you build a dark mode toggle that remembers its state in a variable?

// ---- EXPLANATION ----
// Keep a single boolean, isDarkMode, as the source of truth. The toggle
// button flips that variable and then applies its effect - here, adding or
// removing a class on the body and updating a status label - in one shared
// applyTheme function.
// Real apps would also write this boolean to localStorage so it survives a
// page reload, but the variable itself is what every part of the UI reads
// during the current session.
// The trap is toggling the CSS class directly in the click handler without a
// backing variable - other code then has no simple way to ask "is dark mode
// currently on?" without inspecting the DOM.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const themeToggleButton = document.getElementById("themeToggleButton");
  const themeStatus = document.getElementById("themeStatus");
  let isDarkMode = false;

  function applyTheme() {
    document.body.classList.toggle("dark-mode", isDarkMode);
    themeStatus.textContent = isDarkMode ? "dark" : "light";
    console.log("theme is now:", isDarkMode ? "dark" : "light");
  }

  themeToggleButton.addEventListener("click", function () {
    isDarkMode = !isDarkMode;
    applyTheme();
  });

  applyTheme();
  themeToggleButton.click();
}

// ---- OUTPUT ----
// Browser: the page background flips to dark mode and the status label updates.
// Console: theme is now: light
//          theme is now: dark

// ---- ANSWER ----
// A single boolean variable is the source of truth; the click handler flips it
// and one function applies the resulting class and label together.
