/* =============================================================
   11-Events / 06-bubbling-and-delegation / Q10
   ============================================================= */

// ---- QUESTION ----
// How is stopImmediatePropagation() different from stopPropagation()?

// ---- EXPLANATION ----
// stopPropagation() stops the event moving to the next ELEMENT, but the other
// listeners registered on the current element still run.
// stopImmediatePropagation() also stops those: no further listener runs at all,
// not even a sibling handler on the same element.
// The trap is using the immediate version to silence an ancestor, and quietly
// killing a second handler on the very same element that someone else added.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const innerButton = document.getElementById("innerButton");
  const menuList = document.getElementById("menuList");
  const firstMenuButton = menuList.querySelector(".menu-button");

  innerButton.addEventListener("click", function (clickEvent) {
    console.log("innerButton first listener calls stopPropagation");
    clickEvent.stopPropagation();
  });
  innerButton.addEventListener("click", function () {
    console.log("innerButton second listener STILL runs");
  });

  firstMenuButton.addEventListener("click", function (clickEvent) {
    console.log("menu button first listener calls stopImmediatePropagation");
    clickEvent.stopImmediatePropagation();
  });
  firstMenuButton.addEventListener("click", function () {
    console.log("menu button second listener never runs");
  });
  menuList.addEventListener("click", function () {
    console.log("menuList never runs");
  });

  innerButton.click();
  firstMenuButton.click();
}

// ---- OUTPUT ----
// Browser: nothing visible; the difference is only in which handlers report in.
// Console: innerButton first listener calls stopPropagation
//          innerButton second listener STILL runs
//          menu button first listener calls stopImmediatePropagation

// ---- ANSWER ----
// stopPropagation() spares the other listeners on the same element;
// stopImmediatePropagation() kills them too.
