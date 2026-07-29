/* =============================================================
   06-Functions / 05-this-keyword / Q24
   ============================================================= */

// ---- QUESTION ----
// Why does a class field arrow function keep its `this` even when detached, while a normal method does not?

// ---- EXPLANATION ----
// A normal class method lives on the prototype, so detaching it loses this,
// and because a class is strict mode, this becomes undefined.
// A class FIELD arrow is created separately per instance and lexically
// captures the constructor's this.
// So it works even when detached. Cost: one extra function per instance.

// ---- CODE ----
class ClickCounter {
  clickCount = 0;

  incrementNormal() {
    this.clickCount = this.clickCount + 1;
    console.log("normal method ->", this.clickCount);
  }

  incrementArrow = () => {
    this.clickCount = this.clickCount + 1;
    console.log("arrow field ->", this.clickCount);
  };
}

const counterInstance = new ClickCounter();
const detachedNormal = counterInstance.incrementNormal;
const detachedArrow = counterInstance.incrementArrow;

try {
  detachedNormal();
} catch (caughtError) {
  console.log("detached normal fail ->", caughtError.message);
}

detachedArrow();
detachedArrow();

// ---- OUTPUT ----
// detached normal fail -> Cannot read properties of undefined (reading 'clickCount')
// arrow field -> 1
// arrow field -> 2

// ---- ANSWER ----
// A class field arrow lexically captures the instance's this, so it stays correct even when detached.
