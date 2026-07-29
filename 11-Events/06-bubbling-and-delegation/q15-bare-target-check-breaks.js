/* =============================================================
   11-Events / 06-bubbling-and-delegation / Q15
   ============================================================= */

// ---- QUESTION ----
// Why does a bare event.target class check break when the button has nested
// markup inside it?

// ---- EXPLANATION ----
// event.target is the DEEPEST element that was hit, not the element you think
// you clicked. If the button contains a span, an icon or an image, the target
// is that child - and the child does not carry the button's class.
// So the class check fails and the handler silently ignores a real click.
// This is the number one delegation bug, and it is invisible until someone
// adds an icon to a button that used to be plain text.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const menuList = document.getElementById("menuList");

  menuList.addEventListener("click", function (clickEvent) {
    const clickedElement = clickEvent.target;
    console.log("target was:", clickedElement.nodeName.toLowerCase(),
      "class:", clickedElement.className);

    if (!clickedElement.classList.contains("menu-button")) {
      console.log("check failed, the click is lost");
      return;
    }
    console.log("menu action for:", clickedElement.dataset.menuId);
  });

  const firstMenuButton = menuList.querySelector(".menu-button");
  firstMenuButton.click();
  firstMenuButton.querySelector(".button-label").click();
}

// ---- OUTPUT ----
// Browser: clicking the button edge works, clicking its text label does nothing.
// Console: target was: button class: menu-button
//          menu action for: m1
//          target was: span class: button-label
//          check failed, the click is lost

// ---- ANSWER ----
// event.target is the innermost hit element, so a bare class check misses every click
// that lands on a child node.
