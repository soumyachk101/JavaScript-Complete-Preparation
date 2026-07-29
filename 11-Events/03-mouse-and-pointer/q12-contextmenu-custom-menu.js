/* =============================================================
   11-Events / 03-mouse-and-pointer / Q12
   ============================================================= */

// ---- QUESTION ----
// How do you replace the browser right click menu with your own custom menu?

// ---- EXPLANATION ----
// The "contextmenu" event fires just before the browser shows its own menu.
// Calling preventDefault() on it cancels the native menu, and then you are
// free to show your own element at the pointer position.
// Position the menu with clientX and clientY if it is position: fixed, or with
// pageX and pageY if it is position: absolute in the document.
// The trap: forgetting to hide the custom menu again on the next plain click,
// so it stays stuck on screen forever.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const rightClickArea = document.getElementById("rightClickArea");
  const customMenu = document.getElementById("customMenu");

  rightClickArea.addEventListener("contextmenu", function (contextMenuEvent) {
    contextMenuEvent.preventDefault();
    customMenu.style.left = contextMenuEvent.clientX + "px";
    customMenu.style.top = contextMenuEvent.clientY + "px";
    customMenu.style.display = "block";
    console.log("native menu cancelled:", contextMenuEvent.defaultPrevented);
    console.log("custom menu shown at:", customMenu.style.left, customMenu.style.top);
  });

  document.addEventListener("click", function () {
    customMenu.style.display = "none";
    console.log("custom menu hidden again");
  });

  rightClickArea.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX: 40, clientY: 12 }));
  document.dispatchEvent(new MouseEvent("click", { bubbles: true, clientX: 40, clientY: 12 }));
}

// ---- OUTPUT ----
// Browser: right clicking the right click area shows the small custom menu
//          instead of the browser one; any left click hides it.
// Console: native menu cancelled: true
//          custom menu shown at: 40px 12px
//          custom menu hidden again

// ---- ANSWER ----
// preventDefault() on "contextmenu" suppresses the native menu so you can show
// your own element at the event coordinates.
