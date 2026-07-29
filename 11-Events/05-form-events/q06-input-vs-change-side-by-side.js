/* =============================================================
   11-Events / 05-form-events / Q06
   ============================================================= */

// ---- QUESTION ----
// What is the difference between "input" and "change" on the same field?

// ---- EXPLANATION ----
// Attach both to one field and the pattern is obvious: "input" fires per
// keystroke while the user is still typing, "change" fires once at the end
// when the value is committed.
// Use "input" for live feedback such as a counter or a filter list.
// Use "change" for work you only want once, such as saving to a server.
// Mixing them up gives you either a laggy page or feedback that never
// appears until the user clicks somewhere else.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const compareInputField = document.getElementById("compareInputField");

  compareInputField.addEventListener("input", function (inputEvent) {
    console.log("input  ->", inputEvent.target.value);
  });

  compareInputField.addEventListener("change", function (changeEvent) {
    console.log("change ->", changeEvent.target.value);
  });

  // Three keystrokes, then one commit.
  compareInputField.value = "h";
  compareInputField.dispatchEvent(new Event("input", { bubbles: true }));
  compareInputField.value = "hi";
  compareInputField.dispatchEvent(new Event("input", { bubbles: true }));
  compareInputField.value = "hey";
  compareInputField.dispatchEvent(new Event("input", { bubbles: true }));
  compareInputField.dispatchEvent(new Event("change", { bubbles: true }));
}

// ---- OUTPUT ----
// Browser: the compare field shows "hey".
// Console: input  -> h
//          input  -> hi
//          input  -> hey
//          change -> hey

// ---- ANSWER ----
// "input" is per keystroke for live feedback; "change" is once per commit
// for work you do not want to repeat.
