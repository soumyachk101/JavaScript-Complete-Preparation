/* =============================================================
   11-Events / 08-practice-widgets / Q23
   ============================================================= */

// ---- QUESTION ----
// How do you make a delete button ask for confirmation before it actually
// deletes anything?

// ---- EXPLANATION ----
// Clicking "Delete" does not delete anything directly - it only reveals a
// small confirm box with Yes and No buttons. The actual delete logic only
// runs inside the Yes button's own listener.
// No just hides the confirm box again with no side effects, leaving the
// original item untouched.
// The trap is running the delete logic on the first click and only asking
// "are you sure" as a cosmetic afterthought - the delete must not happen
// until the Yes button specifically fires.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const deleteButton = document.getElementById("deleteButton");
  const confirmBox = document.getElementById("confirmBox");
  const confirmYesButton = document.getElementById("confirmYesButton");
  const confirmNoButton = document.getElementById("confirmNoButton");

  deleteButton.addEventListener("click", function () {
    confirmBox.classList.remove("hidden");
    console.log("confirmation requested, nothing deleted yet");
  });

  confirmYesButton.addEventListener("click", function () {
    confirmBox.classList.add("hidden");
    console.log("item deleted after confirmation");
  });

  confirmNoButton.addEventListener("click", function () {
    confirmBox.classList.add("hidden");
    console.log("delete cancelled, item untouched");
  });

  deleteButton.click();
  confirmNoButton.click();
  deleteButton.click();
  confirmYesButton.click();
}

// ---- OUTPUT ----
// Browser: the confirm box appears on Delete and disappears on either Yes or No.
// Console: confirmation requested, nothing deleted yet
//          delete cancelled, item untouched
//          confirmation requested, nothing deleted yet
//          item deleted after confirmation

// ---- ANSWER ----
// Delete only opens a confirm box; the real delete logic lives solely in the
// Yes button's listener, never in the Delete button's own handler.
