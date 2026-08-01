/* =============================================================
   11-Events / 08-practice-widgets / Q10
   ============================================================= */

// ---- QUESTION ----
// How do you swap the main image when a thumbnail is clicked?

// ---- EXPLANATION ----
// One delegated listener on the thumbnail container reads a data attribute
// off the clicked thumbnail (which image it represents) and writes that value
// onto the main image, typically into its src or a data attribute used for
// display.
// Because it is delegated, adding more thumbnails later needs no extra
// listener setup - the container's one listener already covers them.
// The trap is attaching a click listener to each thumbnail individually - it
// works for the thumbnails that exist at load time but silently misses any
// added afterward.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const galleryMain = document.getElementById("galleryMain");
  const galleryThumbs = document.getElementById("galleryThumbs");

  galleryThumbs.addEventListener("click", function (clickEvent) {
    const thumb = clickEvent.target.closest(".gallery-thumb");
    if (thumb === null) {
      return;
    }
    galleryMain.dataset.currentImage = thumb.dataset.image;
    console.log("main image switched to:", thumb.dataset.image);
  });

  galleryThumbs.querySelector('[data-image="two"]').click();
}

// ---- OUTPUT ----
// Browser: clicking thumbnail 2 updates which image the main frame is showing.
// Console: main image switched to: two

// ---- ANSWER ----
// Delegate the click on the thumbnail container and read a data attribute off
// the clicked thumbnail to decide what the main image should show.
