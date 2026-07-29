/* =============================================================
   10-DOM / 01-dom-introduction / Q14
   ============================================================= */

// ---- QUESTION ----
// How is the `load` event different from `DOMContentLoaded`?

// ---- EXPLANATION ----
// DOMContentLoaded -> only the HTML/DOM is ready.
// load -> DOM + images + CSS + fonts, meaning ALL resources finished loading.
// So load fires much later. If you need to measure an image's
// width/height, you need load; otherwise DOMContentLoaded is enough and faster.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const mainImageElement = document.getElementById("mainImage");
  console.log("Image width right now:", mainImageElement.width);

  window.addEventListener("load", function () {
    console.log("load fired - the image is ready too.");
    console.log("Image width after load:", mainImageElement.width);
  });

  console.log("This line prints before load.");
}

// ---- OUTPUT ----
// Console: Image width right now: 240 (or 0, if not loaded yet)
//          This line prints before load.
//          load fired - the image is ready too.
//          Image width after load: 240

// ---- ANSWER ----
// DOMContentLoaded = DOM ready; load = everything ready, including images.
