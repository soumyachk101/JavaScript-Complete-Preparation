/* =============================================================
   11-Events / 08-practice-widgets / Q20
   ============================================================= */

// ---- QUESTION ----
// How do you build a sidebar that collapses and expands on a button click?

// ---- EXPLANATION ----
// Toggle a single "collapsed" class on the sidebar element and let CSS handle
// the actual width or visibility change - the JavaScript only needs to flip
// one class and update the toggle button's label.
// Keeping the collapsed/expanded state as the presence of a class (rather
// than inline styles) means the transition and layout stay in CSS where they
// belong.
// The trap is setting sidebar.style.display = "none" to collapse it - that
// removes it from layout entirely instead of animating a width or transform,
// which is usually not the intended effect for a collapsible sidebar.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const sidebar = document.getElementById("sidebar");
  const sidebarToggleButton = document.getElementById("sidebarToggleButton");

  sidebarToggleButton.addEventListener("click", function () {
    const isCollapsed = sidebar.classList.toggle("collapsed");
    sidebarToggleButton.textContent = isCollapsed ? "Expand" : "Collapse";
    console.log("sidebar is now:", isCollapsed ? "collapsed" : "expanded");
  });

  sidebarToggleButton.click();
}

// ---- OUTPUT ----
// Browser: the sidebar narrows or hides based on the collapsed class, and the button label flips.
// Console: sidebar is now: collapsed

// ---- ANSWER ----
// Toggle one "collapsed" class on the sidebar and let CSS own the visual
// transition; JavaScript only tracks and flips the state.
