/* =============================================================
   11-Events / 08-practice-widgets / Q13
   ============================================================= */

// ---- QUESTION ----
// How do you let arrow keys move focus through a list and Enter select the
// focused row?

// ---- EXPLANATION ----
// Only one item is normally tabbable (tabindex="0"); the rest start at
// tabindex="-1" so Tab does not stop on each one individually. A single
// keydown listener on the list reads ArrowDown/ArrowUp to move focus, setting
// the new item's tabindex to 0, the old one's back to -1, then calling
// .focus() on the new item.
// Enter reads document.activeElement (or event.target) to know which row is
// focused and acts on it, without needing a separate click listener per row.
// The trap is moving tabindex without also calling .focus() - the roving
// tabindex changes who Tab would land on next, but the browser will not move
// visible focus for you.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const keyNavList = document.getElementById("keyNavList");
  const items = Array.from(keyNavList.querySelectorAll(".keynav-item"));

  keyNavList.addEventListener("keydown", function (keydownEvent) {
    const currentIndex = items.indexOf(document.activeElement);
    if (keydownEvent.key === "Enter" && currentIndex !== -1) {
      console.log("selected:", items[currentIndex].dataset.navId);
      return;
    }
    if (keydownEvent.key !== "ArrowDown" && keydownEvent.key !== "ArrowUp") {
      return;
    }
    const direction = keydownEvent.key === "ArrowDown" ? 1 : -1;
    const nextIndex = Math.min(Math.max(currentIndex + direction, 0), items.length - 1);

    items[currentIndex].tabIndex = -1;
    items[nextIndex].tabIndex = 0;
    items[nextIndex].focus();
    console.log("focus moved to:", items[nextIndex].dataset.navId);
  });

  items[0].focus();
  keyNavList.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true }));
  keyNavList.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
}

// ---- OUTPUT ----
// Browser: ArrowDown visibly moves focus to the next row, and Enter reports the focused row.
// Console: focus moved to: k2
//          selected: k2

// ---- ANSWER ----
// A roving tabindex plus keydown handling for ArrowUp/ArrowDown and Enter lets
// the list behave like a native keyboard-navigable widget.
