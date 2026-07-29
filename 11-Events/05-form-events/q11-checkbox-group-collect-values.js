/* =============================================================
   11-Events / 05-form-events / Q11
   ============================================================= */

// ---- QUESTION ----
// How do you collect the values of every ticked box in a group?

// ---- EXPLANATION ----
// Put one "change" listener on the container instead of one per box, since
// change bubbles up from the checkbox to its ancestors.
// To read the current selection, query the container with the :checked CSS
// pseudo-class and map the matches to their .value.
// querySelectorAll returns a static NodeList, so wrap it in Array.from
// before calling map - that missing step is a very common error.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const toppingGroup = document.getElementById("toppingGroup");
  const toppingCheckboxes = toppingGroup.querySelectorAll(".topping-checkbox");

  function readCheckedToppings() {
    const checkedBoxes = toppingGroup.querySelectorAll(".topping-checkbox:checked");
    return Array.from(checkedBoxes).map(function (checkboxElement) {
      return checkboxElement.value;
    });
  }

  toppingGroup.addEventListener("change", function (changeEvent) {
    console.log("toggled:", changeEvent.target.value, "->", changeEvent.target.checked);
    console.log("selected now:", readCheckedToppings().join(", "));
  });

  toppingCheckboxes[0].click();
  toppingCheckboxes[2].click();
}

// ---- OUTPUT ----
// Browser: the cheese and basil boxes end up ticked.
// Console: toggled: cheese -> true
//          selected now: cheese
//          toggled: basil -> true
//          selected now: cheese, basil

// ---- ANSWER ----
// One change listener on the container plus a ".topping-checkbox:checked"
// query gives you the whole selection at any moment.
