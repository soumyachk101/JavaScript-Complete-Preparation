/* =============================================================
   11-Events / 06-bubbling-and-delegation / Q16
   ============================================================= */

// ---- QUESTION ----
// How does closest() fix the nested markup problem in delegation?

// ---- EXPLANATION ----
// element.closest(selector) starts at the element itself and walks up the
// ancestors until something matches, returning null when nothing does.
// Used on event.target it turns "whatever pixel was hit" into "the component
// that owns it", so a click on a span inside a button still resolves to the
// button.
// Always guard against null, and remember closest() can escape your container,
// so pair it with a contains() check when the listener lives on document.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const menuList = document.getElementById("menuList");

  menuList.addEventListener("click", function (clickEvent) {
    const menuButton = clickEvent.target.closest(".menu-button");

    if (menuButton === null) {
      console.log("click was not inside any menu button - ignoring");
      return;
    }
    console.log("menu action for:", menuButton.dataset.menuId,
      "(hit was", clickEvent.target.nodeName.toLowerCase() + ")");
  });

  const firstMenuButton = menuList.querySelector(".menu-button");
  firstMenuButton.click();
  firstMenuButton.querySelector(".button-label").click();
  menuList.querySelector(".menu-item").click();
}

// ---- OUTPUT ----
// Browser: clicking the button or its text label both trigger the same action.
// Console: menu action for: m1 (hit was button)
//          menu action for: m1 (hit was span)
//          click was not inside any menu button - ignoring

// ---- ANSWER ----
// event.target.closest(selector) maps the deepest hit element back to the component
// you actually care about.
