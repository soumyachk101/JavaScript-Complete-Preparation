/* =============================================================
   11-Events / 02-the-event-object / Q15
   ============================================================= */

// ---- QUESTION ----
// Why does preventDefault sometimes do absolutely nothing?

// ---- EXPLANATION ----
// Every event carries a cancelable flag. If it is false, preventDefault is
// simply ignored: no error is thrown and defaultPrevented stays false.
// Many notification style events are not cancelable, because by the time they
// fire the browser has already done the thing.
// Events you create default to cancelable false unless you ask for it.
// The trap is writing preventDefault, seeing no crash, and assuming it worked.
// Check event.cancelable when the cancel appears to be ignored.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const cancelBox = document.getElementById("cancelBox");

  cancelBox.addEventListener("noticeSent", function (noticeEvent) {
    console.log("cancelable:", noticeEvent.cancelable);
    noticeEvent.preventDefault();
    console.log("defaultPrevented after the call:", noticeEvent.defaultPrevented);
  });

  cancelBox.dispatchEvent(new Event("noticeSent", { cancelable: false }));
  cancelBox.dispatchEvent(new Event("noticeSent", { cancelable: true }));
}

// ---- OUTPUT ----
// Browser: nothing visibly changes; four lines appear in the console.
// Console: cancelable: false
//          defaultPrevented after the call: false
//          cancelable: true
//          defaultPrevented after the call: true

// ---- ANSWER ----
// preventDefault only has an effect when event.cancelable is true; otherwise it is ignored.
