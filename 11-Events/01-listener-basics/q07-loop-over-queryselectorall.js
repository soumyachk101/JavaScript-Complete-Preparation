/* =============================================================
   11-Events / 01-listener-basics / Q07
   ============================================================= */

// ---- QUESTION ----
// How do you attach the same listener to every element returned by
// `querySelectorAll`?

// ---- EXPLANATION ----
// querySelectorAll returns a NodeList, not a single element, so it has no
// addEventListener method of its own.
// You loop over the list and call addEventListener on each element inside.
// NodeList has forEach built in, so no conversion to an array is needed.
// The usual trap is calling menuButtons.addEventListener(...) directly,
// which throws "menuButtons.addEventListener is not a function".

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const menuButtons = document.querySelectorAll(".menu-button");

  console.log("buttons found:", menuButtons.length);

  menuButtons.forEach(function (menuButton) {
    menuButton.addEventListener("click", function (clickEvent) {
      console.log("clicked menu item:", clickEvent.currentTarget.textContent);
    });
  });

  menuButtons.forEach(function (menuButton) {
    menuButton.click();
  });
}

// ---- OUTPUT ----
// Browser: clicking any menu button logs its own label.
// Console: buttons found: 3
//          clicked menu item: Home
//          clicked menu item: Products
//          clicked menu item: Contact

// ---- ANSWER ----
// Loop the NodeList and call addEventListener on each element; the list
// itself has no addEventListener.
