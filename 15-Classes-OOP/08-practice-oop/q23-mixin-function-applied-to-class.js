/* =============================================================
   15-Classes-OOP / 08-practice-oop / Q23
   ============================================================= */

// ---- QUESTION ----
// How do you write a mixin function that adds shared behaviour to a class?

// ---- EXPLANATION ----
// A mixin is a plain function that takes a class and returns a new class
// extending it with extra methods, which sidesteps the "only one parent"
// limit of normal inheritance.
// You can apply several mixins to the same base class by wrapping one call
// inside another.
// The trap is expecting mixins to add their own fields cleanly across
// multiple mixins -> for simple method-only additions like this one it works
// well, but stacking stateful mixins can get confusing fast.

// ---- CODE ----
const Serializable = (BaseClass) =>
  class extends BaseClass {
    toJSON() {
      // spread into a plain object first -> calling JSON.stringify(this)
      // directly would call this same toJSON again and recurse forever
      return JSON.stringify({ ...this });
    }
  };

const Timestamped = (BaseClass) =>
  class extends BaseClass {
    stamp() {
      return `${this.constructor.name} touched at tick ${Timestamped.fixedTick}`;
    }
  };
Timestamped.fixedTick = 1000;

class Note {
  constructor(text) {
    this.text = text;
  }
}

class EnhancedNote extends Timestamped(Serializable(Note)) {}

const meetingNote = new EnhancedNote("discuss roadmap");
console.log("toJSON from the Serializable mixin:", meetingNote.toJSON());
console.log("stamp from the Timestamped mixin:", meetingNote.stamp());
console.log("still an instance of Note:", meetingNote instanceof Note);

// ---- OUTPUT ----
// toJSON from the Serializable mixin: {"text":"discuss roadmap"}
// stamp from the Timestamped mixin: EnhancedNote touched at tick 1000
// still an instance of Note: true

// ---- ANSWER ----
// A mixin function wraps a class in an anonymous subclass that adds extra
// methods, letting several mixins be stacked onto one base class.
