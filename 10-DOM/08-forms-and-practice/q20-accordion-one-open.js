/* =============================================================
   10-DOM / 08-forms-and-practice / Q20
   ============================================================= */

// ---- QUESTION ----
// How do you build an accordion where only one panel can be open?

// ---- EXPLANATION ----
// Each header's panel is the element right after it, which `nextElementSibling`
// gives you — no ids needed, so adding a section needs no JavaScript change.
// Close every panel first, then open the clicked one, same "reset then set"
// shape as the tabs.
// The extra bit: if the clicked panel was already open, leave everything shut,
// so a second click collapses it.
// Check "was it open" BEFORE you close everything, or the answer is always false.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const allAccordionHeaders = document.querySelectorAll(".accordion-header");

  allAccordionHeaders.forEach(function (accordionHeader) {
    accordionHeader.addEventListener("click", function (clickEvent) {
      const clickedPanel = clickEvent.currentTarget.nextElementSibling;
      const wasAlreadyOpen = !clickedPanel.classList.contains("hidden");

      document.querySelectorAll(".accordion-panel").forEach(function (accordionPanel) {
        accordionPanel.classList.add("hidden");
      });

      if (!wasAlreadyOpen) {
        clickedPanel.classList.remove("hidden");
      }
      console.log(clickEvent.currentTarget.textContent, "-> open:", !wasAlreadyOpen);
    });
  });

  allAccordionHeaders[1].click();
}

// ---- OUTPUT ----
// Browser: the first panel closes and the "What is an event?" panel opens;
//          clicking that header again closes it.
// Console: What is an event? -> open: true

// ---- ANSWER ----
// `nextElementSibling` finds the panel; close all, then reopen unless it was already open.
