/* =============================================================
   11-Events / 02-the-event-object / Q11
   ============================================================= */

// ---- QUESTION ----
// How do you stop a link from navigating when it is clicked?

// ---- EXPLANATION ----
// A link click has a built in browser action: follow the href.
// Calling event.preventDefault() inside the click handler cancels that action
// while still letting your own code run.
// The link element and its href are untouched, so you can read the href and
// decide what to do instead, such as loading content with fetch.
// The trap is using return false, which only works with old onclick style
// handlers and does nothing inside addEventListener.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const demoLink = document.getElementById("demoLink");

  demoLink.addEventListener("click", function (clickEvent) {
    clickEvent.preventDefault();
    console.log("navigation cancelled");
    console.log("href is still there:", clickEvent.currentTarget.getAttribute("href"));
  });

  demoLink.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
}

// ---- OUTPUT ----
// Browser: the page stays put when the link is clicked.
// Console: navigation cancelled
//          href is still there: https://example.com

// ---- ANSWER ----
// event.preventDefault() cancels the browser's built in action, here the navigation.
