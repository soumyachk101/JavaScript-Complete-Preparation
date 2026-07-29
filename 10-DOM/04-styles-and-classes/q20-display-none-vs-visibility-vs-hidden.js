/* =============================================================
   10-DOM / 04-styles-and-classes / Q20
   ============================================================= */

// ---- QUESTION ----
// What is the difference between display: none, visibility: hidden, and the
// hidden attribute?

// ---- EXPLANATION ----
// display: none removes the element from the layout completely - it takes up no
// space and its size measures as 0.
// visibility: hidden only makes it invisible; the gap it occupied stays there.
// The hidden attribute (element.hidden = true) is really just a built-in
// browser rule of display: none, which means ANY CSS display rule beats it -
// a very common surprise. Screen readers skip all three.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const displayNoneBoxElement = document.getElementById("displayNoneBox");
  const visibilityBoxElement = document.getElementById("visibilityBox");
  const hiddenAttributeBoxElement = document.getElementById("hiddenAttributeBox");

  displayNoneBoxElement.style.display = "none";
  visibilityBoxElement.style.visibility = "hidden";
  hiddenAttributeBoxElement.hidden = true;

  console.log("display none -> measured height:", displayNoneBoxElement.getBoundingClientRect().height);
  console.log("visibility hidden -> measured height:", visibilityBoxElement.getBoundingClientRect().height);
  console.log("visibility hidden -> computed display:", window.getComputedStyle(visibilityBoxElement).display);
  console.log("hidden attribute -> computed display:", window.getComputedStyle(hiddenAttributeBoxElement).display);
  console.log("hidden reflects to the attribute:", hiddenAttributeBoxElement.getAttribute("hidden"));
}

// ---- OUTPUT ----
// Browser: two boxes vanish and their space closes up; the middle one vanishes but leaves a blank gap.
// Console: display none -> measured height: 0
//          visibility hidden -> measured height: 40
//          visibility hidden -> computed display: block
//          hidden attribute -> computed display: none
//          hidden reflects to the attribute:

// ---- ANSWER ----
// display: none frees the space, visibility: hidden keeps it, and the hidden attribute is just a weak display: none any CSS rule can override.
