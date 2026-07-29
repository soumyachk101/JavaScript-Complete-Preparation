/* =============================================================
   11-Events / 06-bubbling-and-delegation / Q20
   ============================================================= */

// ---- QUESTION ----
// Why can you not delegate the focus and blur events?

// ---- EXPLANATION ----
// focus and blur are defined with bubbles set to false. They reach the target
// element and stop there, so a listener on the parent form never hears them.
// That means the usual delegation pattern simply does not fire, and no error
// is thrown to tell you why.
// The trap is copying a working click delegation and swapping in "blur" for
// form validation. Use focusin and focusout instead, or a capture listener.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const formBox = document.getElementById("formBox");
  const nameInput = document.getElementById("nameInput");

  formBox.addEventListener("focus", function () {
    console.log("formBox heard focus - this never prints");
  });

  nameInput.addEventListener("focus", function (focusEvent) {
    console.log("nameInput heard focus, bubbles:", focusEvent.bubbles);
  });

  nameInput.addEventListener("blur", function (focusEvent) {
    console.log("nameInput heard blur, bubbles:", focusEvent.bubbles);
  });

  nameInput.dispatchEvent(new FocusEvent("focus"));
  nameInput.dispatchEvent(new FocusEvent("blur"));
  console.log("the parent listener stayed silent");
}

// ---- OUTPUT ----
// Browser: tabbing into the name field logs from the input only, never from the box.
// Console: nameInput heard focus, bubbles: false
//          nameInput heard blur, bubbles: false
//          the parent listener stayed silent

// ---- ANSWER ----
// focus and blur do not bubble, so a parent listener never receives them and
// delegation fails silently.
