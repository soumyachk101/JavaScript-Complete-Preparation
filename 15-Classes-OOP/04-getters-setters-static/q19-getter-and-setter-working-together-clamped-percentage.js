/* =============================================================
   15-Classes-OOP / 04-getters-setters-static / Q19
   ============================================================= */

// ---- QUESTION ----
// How do a getter and setter work together to keep a percentage value always
// between 0 and 100?

// ---- EXPLANATION ----
// The setter clamps any incoming number into the valid 0-100 range before it
// is ever stored, using Math.min and Math.max together.
// The getter simply returns whatever was clamped and stored, so reading it
// back always gives a value guaranteed to be in range.
// The trap is clamping only when displaying the value -> the stored data
// itself would still hold the out-of-range number, ready to leak out through
// any other code path that reads the field directly.

// ---- CODE ----
class ProgressBar {
  #percentComplete = 0;

  set percentComplete(value) {
    this.#percentComplete = Math.max(0, Math.min(100, value));
  }

  get percentComplete() {
    return this.#percentComplete;
  }
}

const uploadBar = new ProgressBar();

uploadBar.percentComplete = 50;
console.log("normal value:", uploadBar.percentComplete);

uploadBar.percentComplete = 150;
console.log("clamped down from 150:", uploadBar.percentComplete);

uploadBar.percentComplete = -20;
console.log("clamped up from -20:", uploadBar.percentComplete);

// ---- OUTPUT ----
// normal value: 50
// clamped down from 150: 100
// clamped up from -20: 0

// ---- ANSWER ----
// The setter clamps every incoming value into range before storing it, so
// the getter never has to reject or adjust anything on the way out.
