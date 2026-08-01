/* =============================================================
   11-Events / 08-practice-widgets / Q07
   ============================================================= */

// ---- QUESTION ----
// How does a multi-open accordion differ in code from a single-open one?

// ---- EXPLANATION ----
// The listener still delegates from the container and still reads
// data-panel, but it never touches any panel other than the one that was
// clicked - it just toggles that one panel's hidden class.
// This means any number of sections can be open at the same time, since
// opening one never has a side effect on the others.
// The trap is copying the single-open version and forgetting to delete the
// "close every other panel" loop - that loop is exactly what must NOT be here.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const accordionMulti = document.getElementById("accordionMulti");

  accordionMulti.addEventListener("click", function (clickEvent) {
    const header = clickEvent.target.closest(".accordion-header");
    if (header === null) {
      return;
    }
    const panelName = header.dataset.panel;
    const panel = accordionMulti.querySelector('[data-panel-body="' + panelName + '"]');
    panel.classList.toggle("hidden");
    console.log("section", panelName, panel.classList.contains("hidden") ? "closed" : "opened");
  });

  accordionMulti.querySelector('[data-panel="m1"]').click();
  accordionMulti.querySelector('[data-panel="m2"]').click();
  console.log("both sections can stay open together");
}

// ---- OUTPUT ----
// Browser: both sections end up open at the same time.
// Console: section m1 opened
//          section m2 opened
//          both sections can stay open together

// ---- ANSWER ----
// Multi-open only toggles the clicked panel and never touches the others, so
// any number of sections can stay open simultaneously.
