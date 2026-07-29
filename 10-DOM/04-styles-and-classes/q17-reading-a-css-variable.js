/* =============================================================
   10-DOM / 04-styles-and-classes / Q17
   ============================================================= */

// ---- QUESTION ----
// How do you read the value of a CSS custom property (a CSS variable) from
// JavaScript?

// ---- EXPLANATION ----
// Custom properties are not normal CSS properties, so there is no camelCase
// alias for them - styles.accentColor is undefined.
// You must use getComputedStyle(element).getPropertyValue("--accent-color"),
// with the two dashes and the exact spelling.
// Two gotchas: the returned string often keeps a leading space, so call trim();
// and variables inherit, so you read them from the element that USES them.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const rootStyles = window.getComputedStyle(document.documentElement);
  const accentColorValue = rootStyles.getPropertyValue("--accent-color");

  console.log("raw value:", JSON.stringify(accentColorValue));
  console.log("after trim:", accentColorValue.trim());
  console.log("camelCase does not exist for variables:", rootStyles.accentColor);

  const variableBoxElement = document.getElementById("variableBox");
  const boxStyles = window.getComputedStyle(variableBoxElement);
  console.log("its own --panel-gap:", boxStyles.getPropertyValue("--panel-gap").trim());
  console.log("--accent-color inherited from :root:", boxStyles.getPropertyValue("--accent-color").trim());
}

// ---- OUTPUT ----
// Browser: nothing changes - this file only reads.
// Console: raw value: " #0b5fff"
//          after trim: #0b5fff
//          camelCase does not exist for variables: undefined
//          its own --panel-gap: 24px
//          --accent-color inherited from :root: #0b5fff

// ---- ANSWER ----
// Read a CSS variable with getComputedStyle(element).getPropertyValue("--name") and trim the result.
