/* =============================================================
   10-DOM / 08-forms-and-practice / Q21
   ============================================================= */

// ---- QUESTION ----
// How do you make thumbnails swap the big picture in a gallery?

// ---- EXPLANATION ----
// The thumbnail is a small file; the large version lives in a `data-full`
// attribute on the same element, reachable as `dataset.full`.
// On click, copy that into `mainImage.src` and copy the alt text along with
// it — a picture that changes but keeps the old alt text lies to screen readers.
// Delegate the click from the gallery container so new thumbnails keep working.
// Marking the chosen thumbnail with `.active` gives the user useful feedback.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const mainImageElement = document.getElementById("mainImage");
  const allThumbnails = document.querySelectorAll(".thumbnail");

  allThumbnails.forEach(function (thumbnailImage) {
    thumbnailImage.addEventListener("click", function (clickEvent) {
      const clickedThumbnail = clickEvent.currentTarget;

      mainImageElement.src = clickedThumbnail.dataset.full;
      mainImageElement.alt = clickedThumbnail.alt.replace("thumbnail", "picture");

      allThumbnails.forEach(function (otherThumbnail) {
        otherThumbnail.classList.toggle("active", otherThumbnail === clickedThumbnail);
      });
      console.log("main image now:", mainImageElement.alt);
    });
  });

  allThumbnails[2].click();
}

// ---- OUTPUT ----
// Browser: the big picture turns blue and the blue thumbnail is highlighted.
// Console: main image now: Blue picture

// ---- ANSWER ----
// Copy the thumbnail's `dataset.full` into `mainImage.src`, and update the alt text too.
