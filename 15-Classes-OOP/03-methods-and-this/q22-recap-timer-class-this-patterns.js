/* =============================================================
   15-Classes-OOP / 03-methods-and-this / Q22
   ============================================================= */

// ---- QUESTION ----
// Recap: how can one small class demonstrate chaining, a bound callback, and
// an equals() comparison together?

// ---- EXPLANATION ----
// This ties together the folder: a shared prototype method for the normal
// calls, method chaining by returning this, a bound field so the method stays
// safe when detached into a callback, and a custom equals() since === would
// only check identity.
// Reading a class like this top to bottom is the real skill -> spotting which
// `this` rule applies to each individual line.

// ---- CODE ----
class Timer {
  constructor(label) {
    this.label = label;
    this.tickCount = 0;
    // bound as a field so this method is always safe to detach
    this.tick = this.tick.bind(this);
  }

  tick() {
    this.tickCount += 1;
    return this;
  }

  equals(otherTimer) {
    return this.label === otherTimer.label && this.tickCount === otherTimer.tickCount;
  }
}

const stopwatch = new Timer("stopwatch");
stopwatch.tick().tick().tick();
console.log("chained ticks:", stopwatch.tickCount);

const detachedTick = stopwatch.tick;
detachedTick();
console.log("bound field survives detaching:", stopwatch.tickCount);

const freshTimer = new Timer("stopwatch");
console.log("equals() before matching ticks:", stopwatch.equals(freshTimer));
freshTimer.tick().tick().tick().tick();
console.log("equals() after matching ticks:", stopwatch.equals(freshTimer));

// ---- OUTPUT ----
// chained ticks: 3
// bound field survives detaching: 4
// equals() before matching ticks: false
// equals() after matching ticks: true

// ---- ANSWER ----
// Chaining, a bound field, and a custom equals() can live on the same class,
// each solving a different `this` problem covered earlier in this folder.
