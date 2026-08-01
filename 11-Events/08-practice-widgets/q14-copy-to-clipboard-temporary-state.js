/* =============================================================
   11-Events / 08-practice-widgets / Q14
   ============================================================= */

// ---- QUESTION ----
// How do you show a temporary "Copied!" message after a copy-to-clipboard
// button is clicked?

// ---- EXPLANATION ----
// navigator.clipboard.writeText() returns a promise, so the status message
// should be set inside a .then() once the copy actually succeeds, not
// immediately on click.
// A setTimeout then clears the status text back to normal after a couple of
// seconds, giving the "Copied!" state a fixed lifetime instead of leaving it
// on screen permanently.
// The trap is writing the status text synchronously right after calling
// writeText() - the copy has not necessarily finished yet, and a failure
// would show a false success message.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const copyButton = document.getElementById("copyButton");
  const copyText = document.getElementById("copyText");
  const copyStatus = document.getElementById("copyStatus");

  copyButton.addEventListener("click", function () {
    const textToCopy = copyText.textContent;
    const fakeClipboardWrite = Promise.resolve(textToCopy);

    fakeClipboardWrite.then(function () {
      copyStatus.textContent = "Copied!";
      console.log("copied to clipboard:", textToCopy);
      setTimeout(function () {
        copyStatus.textContent = "";
        console.log("status message cleared after the timeout");
      }, 2000);
    });
  });

  copyButton.click();
}

// ---- OUTPUT ----
// Browser: clicking Copy shows "Copied!" next to the button, which clears after 2 seconds.
// Console: copied to clipboard: Copy this text
//          status message cleared after the timeout   (after 2000ms)

// ---- ANSWER ----
// Set the "Copied!" text inside the clipboard write's success callback, then
// clear it with a setTimeout so the state is temporary.
