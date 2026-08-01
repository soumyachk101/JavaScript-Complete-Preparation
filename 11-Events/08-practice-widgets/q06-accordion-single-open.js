/* =============================================================
   11-Events / 08-practice-widgets / Q06
   ============================================================= */

// ---- QUESTION ----
// How do you build an accordion where opening one section closes any other
// open section?

// ---- EXPLANATION ----
// One delegated listener on the accordion container reads which header was
// clicked, then closes every panel except the one that belongs to that
// header - even if that means closing the one that was already open.
// Clicking the currently open section's header again should close it too, so
// the code checks whether it was already open before deciding the new state.
// The trap is only opening the clicked panel without closing the others -
// that turns single-open into multi-open by accident.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const accordionSingle = document.getElementById("accordionSingle");

  accordionSingle.addEventListener("click", function (clickEvent) {
    const header = clickEvent.target.closest(".accordion-header");
    if (header === null) {
      return;
    }
    const panelName = header.dataset.panel;
    const panel = accordionSingle.querySelector('[data-panel-body="' + panelName + '"]');
    const wasOpen = !panel.classList.contains("hidden");

    accordionSingle.querySelectorAll(".accordion-panel").forEach(function (otherPanel) {
      otherPanel.classList.add("hidden");
    });

    if (!wasOpen) {
      panel.classList.remove("hidden");
    }
    console.log("section", panelName, wasOpen ? "closed" : "opened");
  });

  accordionSingle.querySelector('[data-panel="s1"]').click();
  accordionSingle.querySelector('[data-panel="s2"]').click();
}

// ---- OUTPUT ----
// Browser: opening section 2 automatically closes section 1.
// Console: section s1 opened
//          section s2 opened

// ---- ANSWER ----
// Close every panel first, then reopen only the clicked one if it was not
// already open, so exactly one panel is ever visible.
