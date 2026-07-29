/* =============================================================
   10-DOM / 04-styles-and-classes / Q14
   ============================================================= */

// ---- QUESTION ----
// How do you swap one class for another in a single call?

// ---- EXPLANATION ----
// classList.replace(oldName, newName) removes the old class and puts the new
// one in its place, keeping the position in the list.
// It returns true if the swap happened and false if the old class was not there
// - so it is a no-op on a miss, which makes it safe but also easy to miss a typo.
// It is the natural fit for mutually exclusive state classes such as
// theme-light / theme-dark or status-pending / status-done.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const replaceBoxElement = document.getElementById("replaceBox");

  console.log("classes before:", replaceBoxElement.className);

  const didSwap = replaceBoxElement.classList.replace("theme-light", "theme-dark");
  console.log("swap happened?", didSwap, "| classes:", replaceBoxElement.className);

  const didSwapAgain = replaceBoxElement.classList.replace("theme-light", "theme-dark");
  console.log("trying the same swap twice:", didSwapAgain, "| classes:", replaceBoxElement.className);

  console.log("computed background:", window.getComputedStyle(replaceBoxElement).backgroundColor);
}

// ---- OUTPUT ----
// Browser: the box flips from a white light theme to a dark grey one.
// Console: classes before: box theme-light
//          swap happened? true | classes: box theme-dark
//          trying the same swap twice: false | classes: box theme-dark
//          computed background: rgb(34, 34, 34)

// ---- ANSWER ----
// classList.replace(old, new) swaps one class for another and returns false if the old class was not present.
