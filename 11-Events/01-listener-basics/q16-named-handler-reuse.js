/* =============================================================
   11-Events / 01-listener-basics / Q16
   ============================================================= */

// ---- QUESTION ----
// How do you reuse one named handler function across many elements?

// ---- EXPLANATION ----
// A handler does not need to know in advance which element it belongs to.
// Inside the function, event.currentTarget is the element the listener is
// attached to, so one function can serve every button.
// Name handlers after what they do, such as handleMenuButtonClick, so the
// registration line reads like a sentence.
// The trap is using event.target instead of currentTarget: target is the
// deepest clicked node, which may be an icon inside the button.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const menuButtons = document.querySelectorAll(".menu-button");

  function handleMenuButtonClick(clickEvent) {
    const clickedButton = clickEvent.currentTarget;
    console.log("handler reused for:", clickedButton.dataset.section);
  }

  menuButtons.forEach(function (menuButton) {
    menuButton.addEventListener("click", handleMenuButtonClick);
  });

  console.log("one function is now the listener for", menuButtons.length, "buttons");

  menuButtons.forEach(function (menuButton) {
    menuButton.click();
  });
}

// ---- OUTPUT ----
// Browser: every menu button logs its own data-section value.
// Console: one function is now the listener for 3 buttons
//          handler reused for: home
//          handler reused for: products
//          handler reused for: contact

// ---- ANSWER ----
// Write one named handler and read event.currentTarget inside it, then
// attach that same function to as many elements as you like.
