/* =============================================================
   06-Functions / 05-this-keyword / Q24
   ============================================================= */

// ---- QUESTION ----
// Why does a class field arrow function keep its `this` even when detached, while a normal method does not?

// ---- BEKKHA (Bangla) ----
// Normal class method prototype-e thake, tai detach korle this hariye jay ar
// class strict mode bole undefined hoy. Class FIELD arrow protiti instance-e
// alada kore toiri hoy ebong constructor-er this lexically dhore rakhe.
// Tai detach korleo kaaj kore. Dam: prottek instance-e ekta kore extra function.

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

// ---- UTTOR (short answer) ----
// Class field arrow instance-er this lexically dhore rakhe, tai detach korleo thik thake.
