/* =============================================================
   15-Classes-OOP / 07-prototypes-behind-classes / Q17
   ============================================================= */

// ---- QUESTION ----
// Why does for...in show a hand-written prototype method but not a class method?

// ---- EXPLANATION ----
// Methods defined inside a class body are created as NON-enumerable properties of
// the prototype.
// A method assigned manually with `Constructor.prototype.name = ...` is a normal
// enumerable property, so for...in picks it up.
// Both are equally callable; enumerability only affects listing, not lookup.
// The trap is meeting this difference while migrating old constructor code to
// classes and wondering why a loop suddenly skips the methods.

// ---- CODE ----
class ModernTimer {
  tick() {
    return "modern tick";
  }
}

function LegacyTimer() {}
LegacyTimer.prototype.tick = function () {
  return "legacy tick";
};

const modernInstance = new ModernTimer();
const legacyInstance = new LegacyTimer();

const modernSeenKeys = [];
for (const keyName in modernInstance) {
  modernSeenKeys.push(keyName);
}
const legacySeenKeys = [];
for (const keyName in legacyInstance) {
  legacySeenKeys.push(keyName);
}

console.log("for...in over the class instance:", modernSeenKeys);
console.log("for...in over the legacy instance:", legacySeenKeys);
console.log("class method enumerable?", Object.getOwnPropertyDescriptor(ModernTimer.prototype, "tick").enumerable);
console.log("legacy method enumerable?", Object.getOwnPropertyDescriptor(LegacyTimer.prototype, "tick").enumerable);
console.log("both still callable:", modernInstance.tick(), "/", legacyInstance.tick());

// ---- OUTPUT ----

// ---- ANSWER ----
// Class body methods are non-enumerable prototype properties, so loops skip them
// even though lookup still finds them.
