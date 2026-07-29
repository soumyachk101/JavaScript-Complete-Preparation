/* =============================================================
   11-Events / 06-bubbling-and-delegation / Q14
   ============================================================= */

// ---- QUESTION ----
// How do you use event.target with a class check inside a delegated listener?

// ---- EXPLANATION ----
// The parent listener hears clicks from everything inside it, including
// padding, labels and rows you do not care about. So the first job in the
// handler is to decide whether this click is interesting.
// The simplest filter is a class check on event.target, then an early return
// when it does not match.
// The trap: this only works when the clickable element has no children of its
// own, which is exactly what the next question shows.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const menuList = document.getElementById("menuList");

  menuList.addEventListener("click", function (clickEvent) {
    const clickedElement = clickEvent.target;

    if (!clickedElement.classList.contains("menu-button")) {
      console.log("ignored a click on:", clickedElement.nodeName.toLowerCase());
      return;
    }
    console.log("menu action for:", clickedElement.dataset.menuId);
  });

  const menuButtons = menuList.querySelectorAll(".menu-button");
  menuButtons[0].click();
  menuButtons[2].click();
  menuList.querySelector(".menu-item").click();
}

// ---- OUTPUT ----
// Browser: only the real menu buttons trigger an action; the row around them does not.
// Console: menu action for: m1
//          menu action for: m3
//          ignored a click on: li

// ---- ANSWER ----
// In a delegated handler, filter with a class check on event.target and return early
// when the click is not interesting.
