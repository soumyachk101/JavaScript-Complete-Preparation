/* =============================================================
   15-Classes-OOP / 05-inheritance-and-super / Q15
   ============================================================= */

// ---- QUESTION ----
// Why do very deep inheritance chains become hard to follow?

// ---- EXPLANATION ----
// To know what a single method actually does, you may have to read every
// level above it, since any level could override or partially extend it with
// super.
// The behaviour of the bottom class is effectively spread across every file
// in the chain, instead of living in one place.
// This class deliberately shows five levels overriding the same method, each
// one adding one word, so the final output only makes sense once you trace
// every super call back to the top -> in real code that tracing cost adds up
// fast, which is why composition is often preferred for deep hierarchies.

// ---- CODE ----
class LevelA {
  describe() {
    return "A";
  }
}
class LevelB extends LevelA {
  describe() {
    return `${super.describe()} -> B`;
  }
}
class LevelC extends LevelB {
  describe() {
    return `${super.describe()} -> C`;
  }
}
class LevelD extends LevelC {
  describe() {
    return `${super.describe()} -> D`;
  }
}
class LevelE extends LevelD {
  describe() {
    return `${super.describe()} -> E`;
  }
}

const deepInstance = new LevelE();
console.log("tracing five levels of super calls:", deepInstance.describe());
console.log("understanding this one line required reading all five classes");

// ---- OUTPUT ----
// tracing five levels of super calls: A -> B -> C -> D -> E
// understanding this one line required reading all five classes

// ---- ANSWER ----
// Each extra level of inheritance adds another file you must read to
// understand one method, which is why very deep chains get hard to follow.
