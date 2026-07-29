/* =============================================================
   10-DOM / 04-styles-and-classes / Q03
   ============================================================= */

// ---- QUESTION ----
// Why does `element.style.color` come back empty even though the element is
// clearly coloured on screen?

// ---- EXPLANATION ----
// element.style is ONLY a view of the inline style attribute. It knows nothing
// about your stylesheet, your <style> block, or the browser's defaults.
// If the colour came from a CSS rule like `.card { color: ... }`, then
// element.style.color is the empty string "" - not null, not the real colour.
// This is the single most common beginner trap when reading styles.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const stylesheetBoxElement = document.getElementById("stylesheetBox");

  console.log("classes on it:", stylesheetBoxElement.className);
  console.log("style.color (from a stylesheet rule):", JSON.stringify(stylesheetBoxElement.style.color));
  console.log("style.fontSize:", JSON.stringify(stylesheetBoxElement.style.fontSize));

  const computedStyles = window.getComputedStyle(stylesheetBoxElement);
  console.log("but getComputedStyle sees it:", computedStyles.color);

  stylesheetBoxElement.style.color = "darkgreen";
  console.log("now that it IS inline:", stylesheetBoxElement.style.color);
}

// ---- OUTPUT ----
// Browser: the card's text switches from dark blue to dark green.
// Console: classes on it: box card
//          style.color (from a stylesheet rule): ""
//          style.fontSize: ""
//          but getComputedStyle sees it: rgb(20, 20, 90)
//          now that it IS inline: darkgreen

// ---- ANSWER ----
// element.style only reads and writes INLINE styles; anything from a stylesheet reads back as "".
