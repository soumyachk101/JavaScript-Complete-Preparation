/* =============================================================
   11-Events / 07-advanced-listeners / Q08
   ============================================================= */

// ---- QUESTION ----
// How do you debounce an input handler so it only runs after the user stops
// typing?

// ---- EXPLANATION ----
// A debounced handler starts a timer on every event and cancels the previous
// timer first. The wrapped function only actually runs once the timer finally
// completes without being reset again, which happens once typing pauses.
// This avoids running an expensive search or network call on every single
// keystroke.
// The trap is forgetting to clear the previous timer id - without that, every
// keystroke schedules its own run instead of replacing the old one.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const searchInput = document.getElementById("searchInput");
  const debounceOutput = document.getElementById("debounceOutput");
  let debounceTimerId = null;

  function debounce(handlerFunction, delayMilliseconds) {
    return function (...handlerArguments) {
      clearTimeout(debounceTimerId);
      debounceTimerId = setTimeout(function () {
        handlerFunction.apply(null, handlerArguments);
      }, delayMilliseconds);
    };
  }

  const debouncedSearch = debounce(function () {
    console.log("searching for:", searchInput.value);
    debounceOutput.textContent = "searched for " + searchInput.value;
  }, 300);

  searchInput.addEventListener("input", debouncedSearch);

  searchInput.value = "j";
  searchInput.dispatchEvent(new Event("input"));
  searchInput.value = "ja";
  searchInput.dispatchEvent(new Event("input"));
  searchInput.value = "java";
  searchInput.dispatchEvent(new Event("input"));
  console.log("three keystrokes fired, only the last timer will win in 300ms");
}

// ---- OUTPUT ----
// Browser: typing "j", "ja", "java" quickly only logs one search, for "java".
// Console: three keystrokes fired, only the last timer will win in 300ms
//          searching for: java   (after 300ms)

// ---- ANSWER ----
// Debouncing resets a single timer on every call and only runs the handler
// once the timer finally elapses without being reset again.
