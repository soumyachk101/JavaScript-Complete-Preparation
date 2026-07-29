/* =============================================================
   10-DOM / 04-styles-and-classes / Q04
   ============================================================= */

// ---- QUESTION ----
// How do you read the style that is ACTUALLY being applied to an element?

// ---- EXPLANATION ----
// window.getComputedStyle(element) returns the final result after the browser
// has merged inline styles, stylesheet rules, inherited values and its own
// defaults. That is what the pixels on screen are made of.
// You can read it with camelCase (styles.fontSize) or with the real CSS name
// through getPropertyValue("font-size"). Both give the same answer.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const computedBoxElement = document.getElementById("computedBox");
  const computedStyles = window.getComputedStyle(computedBoxElement);

  console.log("font-size:", computedStyles.fontSize);
  console.log("background:", computedStyles.backgroundColor);
  console.log("display:", computedStyles.display);
  console.log("same thing, dashed name:", computedStyles.getPropertyValue("font-size"));

  computedBoxElement.style.fontSize = "30px";
  const stylesAfterChange = window.getComputedStyle(computedBoxElement);
  console.log("after an inline change:", stylesAfterChange.fontSize);
}

// ---- OUTPUT ----
// Browser: the box's text jumps to 30px.
// Console: font-size: 18px
//          background: rgb(240, 244, 255)
//          display: block
//          same thing, dashed name: 18px
//          after an inline change: 30px

// ---- ANSWER ----
// getComputedStyle(element) gives the real applied value, no matter where the CSS came from.
