/* =============================================================
   10-DOM / 04-styles-and-classes / Q05
   ============================================================= */

// ---- QUESTION ----
// Can you write to the object getComputedStyle returns, and what format are
// its values in?

// ---- EXPLANATION ----
// No - it is read-only. Writing to it either throws or is silently dropped,
// so you always write through element.style or a class instead.
// It also gives back RESOLVED values, not what you typed: percentages and em
// come back in px, and every colour comes back as rgb() or rgba().
// So never compare a computed value against "red" or "50%" - compare px/rgb.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const resolvedBoxElement = document.getElementById("resolvedBox");
  const computedStyles = window.getComputedStyle(resolvedBoxElement);

  console.log("CSS said width: 50% ->", computedStyles.width);
  console.log("CSS said font-size: 1.5em ->", computedStyles.fontSize);
  console.log("CSS said color: red ->", computedStyles.color);

  try {
    computedStyles.setProperty("color", "blue");
    console.log("write succeeded? color is now:", computedStyles.color);
  } catch (styleWriteError) {
    console.log("writing is blocked:", styleWriteError.name);
  }
}

// ---- OUTPUT ----
// Browser: nothing changes - this file only reads.
// Console: CSS said width: 50% -> 360px
//          CSS said font-size: 1.5em -> 24px
//          CSS said color: red -> rgb(255, 0, 0)
//          writing is blocked: NoModificationAllowedError

// ---- ANSWER ----
// getComputedStyle is read-only and returns resolved values - lengths in px, colours in rgb().
