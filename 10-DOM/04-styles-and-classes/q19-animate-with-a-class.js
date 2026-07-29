/* =============================================================
   10-DOM / 04-styles-and-classes / Q19
   ============================================================= */

// ---- QUESTION ----
// What is the right way to animate an element - stepping inline styles in
// JavaScript, or adding a class?

// ---- EXPLANATION ----
// Add a class. Put the transition and the target values in CSS, and let
// JavaScript do one thing: decide WHEN the class goes on.
// The browser then runs the animation on the compositor, which is far smoother
// than a setInterval nudging style.opacity a few times a second, and the timing
// stays where a designer can tune it.
// You can still hear about the end from JavaScript via the transitionend event.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const fadeBoxElement = document.getElementById("fadeBox");

  console.log("opacity before:", window.getComputedStyle(fadeBoxElement).opacity);

  fadeBoxElement.addEventListener("transitionend", (transitionEvent) => {
    console.log("transition finished for:", transitionEvent.propertyName);
    console.log("opacity after:", window.getComputedStyle(fadeBoxElement).opacity);
  });

  setTimeout(() => {
    fadeBoxElement.classList.add("fade-in");
    console.log("class added - CSS is running the animation now");
  }, 400);
}

// ---- OUTPUT ----
// Browser: after a short pause the box slides up and fades in over about 600ms.
// Console: opacity before: 0.15
//          class added - CSS is running the animation now
//          transition finished for: opacity
//          opacity after: 1
//          transition finished for: transform

// ---- ANSWER ----
// Keep the transition in CSS and let JavaScript only add or remove the class - smoother, and the timing stays in the stylesheet.
