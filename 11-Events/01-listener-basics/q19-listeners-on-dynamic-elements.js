/* =============================================================
   11-Events / 01-listener-basics / Q19
   ============================================================= */

// ---- QUESTION ----
// Why does a listener not work on an element created after the page loaded,
// and how do you fix it?

// ---- EXPLANATION ----
// addEventListener attaches to element objects that exist right now. An
// element created later was never part of that earlier query, so it has no
// listener and clicking it does nothing.
// One fix is to attach the listener to each new element as you create it.
// The other fix is delegation: one listener on a parent that already exists,
// which keeps working for every future child. Delegation is covered in its
// own folder; here we do the direct version.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const dynamicList = document.getElementById("dynamicList");

  document.querySelectorAll(".dynamic-item").forEach(function (existingItem) {
    existingItem.addEventListener("click", function () {
      console.log("existing item clicked");
    });
  });

  const newItem = document.createElement("button");
  newItem.className = "dynamic-item";
  newItem.textContent = "Created by script";
  dynamicList.appendChild(newItem);

  console.log("new item has no listener yet, clicking it does nothing:");
  newItem.click();

  newItem.addEventListener("click", function (clickEvent) {
    console.log("now it works:", clickEvent.currentTarget.textContent);
  });

  newItem.click();
}

// ---- OUTPUT ----
// Browser: a new button appears in the dynamic list and reacts to clicks.
// Console: new item has no listener yet, clicking it does nothing:
//          now it works: Created by script

// ---- ANSWER ----
// Elements created later miss earlier registrations; attach the listener
// when you create the element, or delegate from a stable parent.
