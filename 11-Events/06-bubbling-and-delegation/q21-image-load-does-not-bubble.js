/* =============================================================
   11-Events / 06-bubbling-and-delegation / Q21
   ============================================================= */

// ---- QUESTION ----
// Does the load event of an image bubble up to its container?

// ---- EXPLANATION ----
// No. load, error, abort and similar resource events are fired directly on the
// element with bubbles set to false, so a listener on the wrapper div is never
// reached during the bubble phase.
// But bubbles false only removes the trip UP. The capture phase still runs,
// so an ancestor listener registered with { capture: true } does receive it.
// That is the standard trick for watching every image on a page from one place.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const imageBox = document.getElementById("imageBox");
  const demoImage = document.getElementById("demoImage");

  imageBox.addEventListener("load", function () {
    console.log("imageBox bubble listener - never runs");
  });

  imageBox.addEventListener("load", function (loadEvent) {
    console.log("imageBox capture listener DOES run for:", loadEvent.target.id);
  }, { capture: true });

  demoImage.addEventListener("load", function (loadEvent) {
    console.log("demoImage heard load, bubbles:", loadEvent.bubbles);
  });

  demoImage.dispatchEvent(new Event("load"));
  console.log("done");
}

// ---- OUTPUT ----
// Browser: the small image loads and only the capture and target listeners report.
// Console: imageBox capture listener DOES run for: demoImage
//          demoImage heard load, bubbles: false
//          done

// ---- ANSWER ----
// load does not bubble, so catch it on the element itself or with a capture listener
// on an ancestor.
