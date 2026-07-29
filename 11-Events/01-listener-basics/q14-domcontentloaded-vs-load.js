/* =============================================================
   11-Events / 01-listener-basics / Q14
   ============================================================= */

// ---- QUESTION ----
// What is the difference between the `DOMContentLoaded` and the `load`
// event?

// ---- EXPLANATION ----
// DOMContentLoaded fires as soon as the HTML has been parsed and the DOM
// tree exists, without waiting for images, fonts or stylesheets.
// load fires later, once every sub resource has finished downloading.
// Use DOMContentLoaded when you only need elements to exist, which is almost
// always. Use load only when you need real image sizes or similar.
// The trap: if your script runs after the page already loaded, a listener
// added now will never fire, because the event is long gone.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  console.log("document.readyState right now:", document.readyState);

  document.addEventListener("DOMContentLoaded", function (readyEvent) {
    console.log("DOMContentLoaded: the DOM tree is ready,", readyEvent.type);
  });

  window.addEventListener("load", function (loadEvent) {
    console.log("load: images and styles are done too,", loadEvent.type);
  });

  // These may already have fired for real, so dispatch copies to demonstrate.
  document.dispatchEvent(new Event("DOMContentLoaded"));
  window.dispatchEvent(new Event("load"));
}

// ---- OUTPUT ----
// Browser: both messages appear as soon as the page finishes loading.
// Console: document.readyState right now: loading
//          DOMContentLoaded: the DOM tree is ready, DOMContentLoaded
//          load: images and styles are done too, load

// ---- ANSWER ----
// DOMContentLoaded means the markup is parsed; load means every resource has
// finished, so prefer DOMContentLoaded for DOM work.
