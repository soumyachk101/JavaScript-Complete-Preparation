/* =============================================================
   10-DOM / 05-create-insert-remove / Q07
   ============================================================= */

// ---- QUESTION ----
// What are the four positions of insertAdjacentElement?

// ---- EXPLANATION ----
// element.insertAdjacentElement(position, node) does all four placements with
// one method, so you do not have to remember four different names.
// "beforebegin" -> just outside, above the element (same as before()).
// "afterbegin"  -> inside, as the first child (same as prepend()).
// "beforeend"   -> inside, as the last child (same as append()).
// "afterend"    -> just outside, below the element (same as after()).
// It returns the inserted element, and the two "outside" positions need a parent.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const outputBoxElement = document.getElementById("outputBox");

  const makeMarker = function (labelText) {
    const markerElement = document.createElement("p");
    markerElement.textContent = labelText;
    return markerElement;
  };

  outputBoxElement.insertAdjacentElement("beforebegin", makeMarker("beforebegin"));
  outputBoxElement.insertAdjacentElement("afterbegin", makeMarker("afterbegin"));
  outputBoxElement.insertAdjacentElement("beforeend", makeMarker("beforeend"));
  const lastInserted = outputBoxElement.insertAdjacentElement("afterend", makeMarker("afterend"));

  console.log("children inside the box:", outputBoxElement.children.length);
  console.log("first child inside:", outputBoxElement.firstElementChild.textContent);
  console.log("last child inside:", outputBoxElement.lastElementChild.textContent);
  console.log("it returns the inserted element:", lastInserted.textContent);
  console.log("sibling above the box:", outputBoxElement.previousElementSibling.textContent);
}

// ---- OUTPUT ----
// Browser: four paragraphs appear around and inside the output box, in the
//          order beforebegin, afterbegin, beforeend, afterend.
// Console: children inside the box: 2
//          first child inside: afterbegin
//          last child inside: beforeend
//          it returns the inserted element: afterend
//          sibling above the box: beforebegin

// ---- ANSWER ----
// insertAdjacentElement covers all four spots: beforebegin, afterbegin, beforeend, afterend.
