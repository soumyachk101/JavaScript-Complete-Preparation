/* =============================================================
   11-Events / 08-practice-widgets / Q04
   ============================================================= */

// ---- QUESTION ----
// How do you close a modal both on the Escape key and on a click outside its box?

// ---- EXPLANATION ----
// Escape-to-close needs a keydown listener checking event.key === "Escape".
// Click-outside needs a click listener on the overlay itself, then checking
// that the click target IS the overlay and not something inside the modal
// box - otherwise clicking inside the modal would also close it, since the
// click bubbles up to the overlay.
// The trap is putting the click listener on document and forgetting to stop
// it from firing when the modal opens - closing it the instant it opens
// because the opening click is still bubbling.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const openModalButton = document.getElementById("openModalButton");
  const modalOverlay = document.getElementById("modalOverlay");
  const modalCloseButton = document.getElementById("modalCloseButton");

  function openModal() {
    modalOverlay.classList.remove("hidden");
    console.log("modal opened");
  }

  function closeModal() {
    modalOverlay.classList.add("hidden");
    console.log("modal closed");
  }

  openModalButton.addEventListener("click", openModal);
  modalCloseButton.addEventListener("click", closeModal);

  modalOverlay.addEventListener("click", function (clickEvent) {
    if (clickEvent.target === modalOverlay) {
      closeModal();
    }
  });

  document.addEventListener("keydown", function (keydownEvent) {
    if (keydownEvent.key === "Escape" && !modalOverlay.classList.contains("hidden")) {
      closeModal();
    }
  });

  openModalButton.click();
  modalOverlay.dispatchEvent(new MouseEvent("click"));
  openModalButton.click();
  document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
}

// ---- OUTPUT ----
// Browser: the modal opens and closes with a click on the backdrop or the Escape key.
// Console: modal opened
//          modal closed
//          modal opened
//          modal closed

// ---- ANSWER ----
// Check that the click target is the overlay itself for click-outside, and
// listen for keydown with key === "Escape" for the keyboard case.
