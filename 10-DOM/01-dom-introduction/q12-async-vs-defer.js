/* =============================================================
   10-DOM / 01-dom-introduction / Q12
   ============================================================= */

// ---- QUESTION ----
// What is the difference between `async` and `defer` on a script tag?

// ---- EXPLANATION ----
// Both download in the background, but they differ in when they run:
// async -> runs IMMEDIATELY after downloading finishes, no order
//          guarantee, the DOM might not be ready yet.
// defer -> runs AFTER HTML parsing finishes, in the order written.
// Trap: using async on a script that touches the DOM commonly causes a "null" error.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const scriptTagList = document.querySelectorAll("script");

  scriptTagList.forEach(function (scriptTag, index) {
    console.log("script", index, "-> async:", scriptTag.async, "| defer:", scriptTag.defer);
  });

  console.log("Is the DOM ready?", document.readyState !== "loading");
  console.log("Rule: need the DOM -> defer. Independent analytics -> async.");
}

// ---- OUTPUT ----
// Console: script 0 -> async: false | defer: false
//          Is the DOM ready? true
//          Rule: need the DOM -> defer. Independent analytics -> async.

// ---- ANSWER ----
// async = runs whenever it's ready (no order), defer = runs in order after HTML parsing.
