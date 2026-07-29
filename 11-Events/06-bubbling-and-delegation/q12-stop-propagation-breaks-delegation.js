/* =============================================================
   11-Events / 06-bubbling-and-delegation / Q12
   ============================================================= */

// ---- QUESTION ----
// Why is calling stopPropagation() rude to other people's code?

// ---- EXPLANATION ----
// Analytics, menu closers and outside-click handlers are usually delegated
// listeners sitting on document. They only work because clicks bubble up.
// The moment one widget calls stopPropagation(), the click dies before it
// reaches document, and every one of those global features silently breaks.
// Nothing throws, so the bug shows up weeks later as "the dropdown will not
// close". Prefer a flag on the event or a target check over stopping the trip.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const innerButton = document.getElementById("innerButton");
  const menuButton = document.querySelector(".menu-button");

  document.addEventListener("click", function (clickEvent) {
    console.log("analytics saw a click on:", clickEvent.target.className || clickEvent.target.id);
  });

  innerButton.addEventListener("click", function (clickEvent) {
    console.log("widget handled its own click and called stopPropagation");
    clickEvent.stopPropagation();
  });

  menuButton.addEventListener("click", function () {
    console.log("polite widget handled its click and let it keep bubbling");
  });

  innerButton.click();
  menuButton.click();
}

// ---- OUTPUT ----
// Browser: both buttons work, but only one of them is ever recorded by analytics.
// Console: widget handled its own click and called stopPropagation
//          polite widget handled its click and let it keep bubbling
//          analytics saw a click on: menu-button

// ---- ANSWER ----
// stopPropagation() silently disables every delegated listener further up the tree,
// so use it only when you really mean to block them.
