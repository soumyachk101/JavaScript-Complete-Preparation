/* =============================================================
   10-DOM / 03-content-and-attributes / Q15
   ============================================================= */

// ---- QUESTION ----
// What do the four positions of `insertAdjacentHTML` mean?

// ---- EXPLANATION ----
// insertAdjacentHTML(position, htmlString) adds markup WITHOUT rebuilding the
// element, so existing children keep their listeners and state.
// "beforebegin" -> just before the element itself (becomes a sibling).
// "afterbegin"  -> inside, as the FIRST child.
// "beforeend"   -> inside, as the LAST child (the everyday one).
// "afterend"    -> just after the element (becomes a sibling).
// Remember: the two "begin/end" ones are inside, the other two are outside.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const insertTargetElement = document.getElementById("insertTarget");

  insertTargetElement.insertAdjacentHTML("beforebegin", "<p>1 - beforebegin (outside, above)</p>");
  insertTargetElement.insertAdjacentHTML("afterbegin", "<p>2 - afterbegin (inside, first)</p>");
  insertTargetElement.insertAdjacentHTML("beforeend", "<p>3 - beforeend (inside, last)</p>");
  insertTargetElement.insertAdjacentHTML("afterend", "<p>4 - afterend (outside, below)</p>");

  console.log("children inside the target:", insertTargetElement.children.length);
  console.log("first child inside:", insertTargetElement.firstElementChild.textContent);
  console.log("last child inside:", insertTargetElement.lastElementChild.textContent);
  console.log("sibling above:", insertTargetElement.previousElementSibling.textContent);
  console.log("sibling below:", insertTargetElement.nextElementSibling.textContent);
}

// ---- OUTPUT ----
// Browser: inside #insertTarget the numbers 2 and 3 wrap the original text,
//          and lines 1 and 4 appear just outside the box, above and below it.
// Console: children inside the target: 3
//          first child inside: 2 - afterbegin (inside, first)
//          last child inside: 3 - beforeend (inside, last)
//          sibling above: 1 - beforebegin (outside, above)
//          sibling below: 4 - afterend (outside, below)

// ---- ANSWER ----
// beforebegin/afterend are outside the element, afterbegin/beforeend are inside it.
