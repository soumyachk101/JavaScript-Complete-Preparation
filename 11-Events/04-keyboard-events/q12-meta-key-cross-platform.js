/* =============================================================
   11-Events / 04-keyboard-events / Q12
   ============================================================= */

// ---- QUESTION ----
// What is event.metaKey, and how do you write one shortcut check that works
// on both macOS and Windows?

// ---- EXPLANATION ----
// event.metaKey is true when the Command key on macOS or the Windows key is
// held. Mac users press Command plus K where Windows users press Ctrl plus K,
// so a hard coded ctrlKey check quietly breaks for half your users.
// The simple fix is to accept either: `keyEvent.metaKey || keyEvent.ctrlKey`.
// The stricter fix detects the platform and demands the right one, which is
// what a real app does so Ctrl+K on a Mac does not fire the shortcut twice.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const runningOnMac = navigator.userAgent.indexOf("Mac") !== -1;
  console.log("running on a Mac:", runningOnMac);

  document.addEventListener("keydown", function (keyEvent) {
    const commandKeyHeld = runningOnMac ? keyEvent.metaKey : keyEvent.ctrlKey;
    if (commandKeyHeld && keyEvent.key.toLowerCase() === "k") {
      keyEvent.preventDefault();
      console.log("Command or Ctrl + K -> open the search box.");
    } else {
      console.log("ignored, metaKey:", keyEvent.metaKey, "ctrlKey:", keyEvent.ctrlKey);
    }
  });

  document.dispatchEvent(new KeyboardEvent("keydown", { key: "k", code: "KeyK", metaKey: true, bubbles: true, cancelable: true }));
  document.dispatchEvent(new KeyboardEvent("keydown", { key: "k", code: "KeyK", ctrlKey: true, bubbles: true, cancelable: true }));
}

// ---- OUTPUT ----
// Browser: nothing visibly changes; one of the two combinations wins,
//          depending on the platform you are running on.
// Console: running on a Mac: true
//          Command or Ctrl + K -> open the search box.
//          ignored, metaKey: false ctrlKey: true
//          (on Windows or Linux the last two lines swap places)

// ---- ANSWER ----
// event.metaKey is Command on macOS and the Windows key elsewhere; pick
// metaKey on a Mac and ctrlKey everywhere else for one portable shortcut.
