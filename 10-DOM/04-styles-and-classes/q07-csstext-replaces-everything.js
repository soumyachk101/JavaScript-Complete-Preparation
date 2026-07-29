/* =============================================================
   10-DOM / 04-styles-and-classes / Q07
   ============================================================= */

// ---- QUESTION ----
// What does `style.cssText` do, and why is it dangerous?

// ---- EXPLANATION ----
// style.cssText is the whole inline style attribute as one string, so you can
// write several declarations in a single assignment using real CSS syntax.
// The catch: assigning to it REPLACES the entire attribute. Every inline style
// that was already there - from the HTML or from earlier JavaScript - is wiped.
// If you only want to add, use `+=` (and keep the semicolons), or Object.assign.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const cssTextBoxElement = document.getElementById("cssTextBox");

  console.log("inline style from the HTML:", cssTextBoxElement.style.cssText);

  cssTextBoxElement.style.cssText = "background-color: lavender; padding: 18px;";
  console.log("after assigning cssText:", cssTextBoxElement.style.cssText);
  console.log("the green border survived?", JSON.stringify(cssTextBoxElement.style.border));

  cssTextBoxElement.style.cssText += "color: purple; font-weight: bold;";
  console.log("after appending with +=:", cssTextBoxElement.style.cssText);
}

// ---- OUTPUT ----
// Browser: the box loses its green border, turns lavender, and its text goes bold purple.
// Console: inline style from the HTML: border: 3px solid green;
//          after assigning cssText: background-color: lavender; padding: 18px;
//          the green border survived? ""
//          after appending with +=: background-color: lavender; padding: 18px; color: purple; font-weight: bold;

// ---- ANSWER ----
// cssText sets many declarations at once but overwrites the whole inline style attribute - use += or Object.assign to add.
