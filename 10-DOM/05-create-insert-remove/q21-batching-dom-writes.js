/* =============================================================
   10-DOM / 05-create-insert-remove / Q21
   ============================================================= */

// ---- QUESTION ----
// How much slower is appending inside a loop than building once and inserting?

// ---- EXPLANATION ----
// Every insertion into a LIVE element invalidates the layout of that subtree.
// Do it 2000 times in a loop and you are asking the browser to redo that work
// 2000 times.
// Build the same 2000 nodes inside a DocumentFragment and the page is touched
// exactly once, so there is one round of layout.
// performance.now() gives a millisecond timestamp; take one before and one after
// and subtract. Numbers vary per machine, but the shape of the result does not.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const benchBoxElement = document.getElementById("benchBox");
  const itemCount = 2000;

  const slowStart = performance.now();
  for (let itemIndex = 0; itemIndex < itemCount; itemIndex += 1) {
    const rowElement = document.createElement("p");
    rowElement.textContent = "row " + itemIndex;
    benchBoxElement.append(rowElement);
  }
  const slowMilliseconds = performance.now() - slowStart;

  benchBoxElement.replaceChildren();

  const fastStart = performance.now();
  const rowsFragment = document.createDocumentFragment();
  for (let itemIndex = 0; itemIndex < itemCount; itemIndex += 1) {
    const rowElement = document.createElement("p");
    rowElement.textContent = "row " + itemIndex;
    rowsFragment.append(rowElement);
  }
  benchBoxElement.append(rowsFragment);
  const fastMilliseconds = performance.now() - fastStart;

  console.log("one append per item:", slowMilliseconds.toFixed(1), "ms");
  console.log("fragment, one append:", fastMilliseconds.toFixed(1), "ms");
  console.log("rows on the page:", benchBoxElement.children.length);
}

// ---- OUTPUT ----
// Browser: the bench box fills with 2000 rows, empties, and fills again.
// Console: one append per item: 24.6 ms
//          fragment, one append: 6.8 ms
//          rows on the page: 2000
//          (your exact numbers will differ, the ratio is the point)

// ---- ANSWER ----
// Build off-document and insert once - looping insertions into a live element makes the browser redo layout every time.
