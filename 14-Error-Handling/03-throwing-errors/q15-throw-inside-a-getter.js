/* =============================================================
   14-Error-Handling / 03-throwing-errors / Q15
   ============================================================= */

// ---- QUESTION ----
// Can a getter throw, and what does that look like from the calling code that
// simply reads `object.property`?

// ---- EXPLANATION ----
// A getter is still a function under the hood, so yes, it can throw exactly
// like any other function - even though the calling code looks like a plain
// property read with no parentheses.
// This is useful to enforce an invariant on read (e.g. "you cannot read
// `remainingBudget` before `totalBudget` is set"), but it is also a trap for
// the reader: `object.property` LOOKS safe and side-effect free, so a throw
// hiding behind it can be surprising unless it is well documented.
// Wrap the property read in try/catch exactly as you would a function call.

// ---- CODE ----
class BudgetTracker {
  #totalBudget = null;
  #amountSpent = 0;

  setTotalBudget(amount) {
    this.#totalBudget = amount;
  }

  spend(amount) {
    this.#amountSpent += amount;
  }

  get remainingBudget() {
    if (this.#totalBudget === null) {
      throw new Error("remainingBudget: totalBudget has not been set yet");
    }
    return this.#totalBudget - this.#amountSpent;
  }
}

const tracker = new BudgetTracker();

try {
  console.log(tracker.remainingBudget); // looks like a plain read, but throws
} catch (error) {
  console.log("caught from a property read:", error.message);
}

tracker.setTotalBudget(500);
tracker.spend(120);
console.log("remaining budget:", tracker.remainingBudget);

// ---- OUTPUT ----
// caught from a property read: remainingBudget: totalBudget has not been set yet
// remaining budget: 380

// ---- ANSWER ----
// A getter can throw just like any function; wrap property reads in try/catch
// whenever the getter documents that it may throw.
