/* =============================================================
   10-DOM / 05-create-insert-remove / Q17
   ============================================================= */

// ---- QUESTION ----
// What is a DocumentFragment and why does it exist?

// ---- EXPLANATION ----
// A DocumentFragment is a lightweight, parentless container that is NOT part of
// the document - nothing you put in it is rendered or laid out.
// You fill it in memory, then insert it once. The browser only does one real
// piece of layout work instead of one per child.
// The magic bit: inserting a fragment inserts its CHILDREN, not the fragment
// itself. The fragment stays behind, empty, and no extra wrapper appears in the
// HTML - which is why it beats a temporary div.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const outputBoxElement = document.getElementById("outputBox");
  const workingFragment = document.createDocumentFragment();

  const firstLine = document.createElement("p");
  firstLine.textContent = "Line one from the fragment";
  const secondLine = document.createElement("p");
  secondLine.textContent = "Line two from the fragment";
  workingFragment.append(firstLine, secondLine);

  console.log("children waiting in the fragment:", workingFragment.children.length);
  console.log("the fragment has no parent:", workingFragment.parentNode);
  console.log("its children are not on the page yet:", firstLine.isConnected);

  outputBoxElement.append(workingFragment);

  console.log("children in the box now:", outputBoxElement.children.length);
  console.log("the fragment is empty afterwards:", workingFragment.children.length);
  console.log("no wrapper was added:", outputBoxElement.firstElementChild.tagName);
}

// ---- OUTPUT ----
// Browser: two paragraphs appear inside the output box, with no extra wrapper
//          element around them.
// Console: children waiting in the fragment: 2
//          the fragment has no parent: null
//          its children are not on the page yet: false
//          children in the box now: 2
//          the fragment is empty afterwards: 0
//          no wrapper was added: P

// ---- ANSWER ----
// A DocumentFragment is an off-document staging area; inserting it moves its children in, leaving no wrapper.
