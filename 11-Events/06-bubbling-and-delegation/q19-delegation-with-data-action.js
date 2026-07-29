/* =============================================================
   11-Events / 06-bubbling-and-delegation / Q19
   ============================================================= */

// ---- QUESTION ----
// How do you route several different actions through one delegated listener
// using a data-action attribute?

// ---- EXPLANATION ----
// Put the intent in the markup: data-action="save" on each button. The single
// handler reads closest("[data-action]"), looks up dataset.action and calls
// the matching function from a plain object of handlers.
// Adding a new button is then an HTML change plus one entry in that object -
// no new listener, no new if branch chain.
// The trap is forgetting the fallback for an unknown action name.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const toolbar = document.getElementById("toolbar");

  const actionHandlers = {
    save: function () { console.log("saving the document"); },
    copy: function () { console.log("copying the document"); },
    delete: function () { console.log("deleting the document"); }
  };

  toolbar.addEventListener("click", function (clickEvent) {
    const actionElement = clickEvent.target.closest("[data-action]");
    if (actionElement === null) {
      console.log("that click carried no action");
      return;
    }

    const actionName = actionElement.dataset.action;
    const handler = actionHandlers[actionName];
    if (typeof handler !== "function") {
      console.log("unknown action:", actionName);
      return;
    }
    handler();
  });

  const toolbarButtons = toolbar.querySelectorAll("[data-action]");
  toolbarButtons.forEach(function (toolbarButton) {
    toolbarButton.click();
  });
  document.getElementById("toolbarNote").click();
}

// ---- OUTPUT ----
// Browser: each toolbar button runs its own action through the one listener.
// Console: saving the document
//          copying the document
//          deleting the document
//          that click carried no action

// ---- ANSWER ----
// One delegated listener plus data-action and a lookup object routes any number of
// buttons without extra listeners.
