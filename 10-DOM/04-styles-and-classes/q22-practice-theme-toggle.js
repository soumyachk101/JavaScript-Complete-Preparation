/* =============================================================
   10-DOM / 04-styles-and-classes / Q22
   ============================================================= */

// ---- QUESTION ----
// Practice: build a light/dark theme toggle that uses classList, a CSS custom
// property and getComputedStyle together.

// ---- EXPLANATION ----
// This ties the whole folder together. classList.toggle returns whether the
// class is on, and that boolean drives the force flag of the opposite class,
// so the two theme classes can never both be applied.
// The accent colour is a CSS variable, so one setProperty re-themes every rule
// that reads it - no need to touch each property by hand.
// getComputedStyle is then used to VERIFY what actually landed on screen.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const themePanelElement = document.getElementById("themePanel");
  const themeToggleButtonElement = document.getElementById("themeToggleButton");

  themeToggleButtonElement.addEventListener("click", () => {
    const isDarkTheme = themePanelElement.classList.toggle("theme-dark");
    themePanelElement.classList.toggle("theme-light", !isDarkTheme);
    themePanelElement.style.setProperty("--accent-color", isDarkTheme ? "#ffb300" : "#0b5fff");

    const panelStyles = window.getComputedStyle(themePanelElement);
    themeToggleButtonElement.textContent = isDarkTheme ? "Switch to light" : "Switch to dark";

    console.log("dark theme on?", isDarkTheme, "| classes:", themePanelElement.className);
    console.log("accent variable:", panelStyles.getPropertyValue("--accent-color").trim());
    console.log("real background:", panelStyles.backgroundColor, "| real border:", panelStyles.borderColor);
  });
}

// ---- OUTPUT ----
// Browser: clicking the button flips the panel between light and dark, the border
//          accent changes colour, and the button relabels itself.
// Console: dark theme on? true | classes: box accent-border theme-dark
//          accent variable: #ffb300
//          real background: rgb(34, 34, 34) | real border: rgb(255, 179, 0)
//          dark theme on? false | classes: box accent-border theme-dark theme-light
//          accent variable: #0b5fff
//          real background: rgb(255, 255, 255) | real border: rgb(11, 95, 255)

// ---- ANSWER ----
// Let classList carry the named theme state, a CSS variable carry the accent, and getComputedStyle confirm the result.
