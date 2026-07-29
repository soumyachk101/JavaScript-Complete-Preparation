/* =============================================================
   10-DOM / 01-dom-introduction / Q08
   ============================================================= */

// ---- QUESTION ----
// What is `document.documentElement` and what is it used for?

// ---- EXPLANATION ----
// document.documentElement is the <html> tag itself.
// It's needed most often for: getting the page's scroll position, setting
// a CSS variable, or applying a theme class ("dark").
// Trap: applying a theme class to body means some CSS (like a background
// on html) doesn't work - so applying it to <html> is better practice.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const rootElement = document.documentElement;
  console.log("documentElement tag:", rootElement.tagName);
  console.log("lang attribute:", rootElement.getAttribute("lang"));
  console.log("scroll from the top:", rootElement.scrollTop);

  rootElement.style.setProperty("--main-color", "tomato");
  console.log("CSS variable set to:", rootElement.style.getPropertyValue("--main-color"));
}

// ---- OUTPUT ----
// Console: documentElement tag: HTML
//          lang attribute: en
//          scroll from the top: 0
//          CSS variable set to: tomato

// ---- ANSWER ----
// documentElement = the <html> element; used for theme classes and CSS variables.
