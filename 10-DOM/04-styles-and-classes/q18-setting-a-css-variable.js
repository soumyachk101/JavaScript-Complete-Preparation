/* =============================================================
   10-DOM / 04-styles-and-classes / Q18
   ============================================================= */

// ---- QUESTION ----
// How do you change a CSS custom property from JavaScript, and what does the
// element you set it on decide?

// ---- EXPLANATION ----
// element.style.setProperty("--accent-color", value) writes the variable as an
// inline style. Plain assignment does not work: style["--accent-color"] is not
// a real property, so setProperty is the only route.
// The element you choose is the scope. Setting it on one box re-themes just
// that box; setting it on document.documentElement (the :root of your CSS)
// re-themes everything that reads the variable. One line, whole-page theming.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const setVariableBoxElement = document.getElementById("setVariableBox");

  setVariableBoxElement.style.setProperty("--accent-color", "#c2185b");
  console.log("inline style attribute:", setVariableBoxElement.getAttribute("style"));
  console.log("its border followed the variable:", window.getComputedStyle(setVariableBoxElement).borderColor);

  const otherAccentUserElement = document.getElementById("variableBox");
  console.log("a sibling is untouched:", window.getComputedStyle(otherAccentUserElement).getPropertyValue("--accent-color").trim());

  document.documentElement.style.setProperty("--accent-color", "#2e7d32");
  console.log("now set on :root, the sibling sees:", window.getComputedStyle(otherAccentUserElement).getPropertyValue("--accent-color").trim());
}

// ---- OUTPUT ----
// Browser: one box gets a pink border; everything else that uses the accent turns green.
// Console: inline style attribute: --accent-color: #c2185b;
//          its border followed the variable: rgb(194, 24, 91)
//          a sibling is untouched: #0b5fff
//          now set on :root, the sibling sees: #2e7d32

// ---- ANSWER ----
// Use style.setProperty("--name", value); the element you set it on defines the scope, and documentElement themes the whole page.
