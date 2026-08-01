/* =============================================================
   15-Classes-OOP / 05-inheritance-and-super / Q05
   ============================================================= */

// ---- QUESTION ----
// What happens when a subclass defines a method with the same name as the
// parent's, but never calls super?

// ---- EXPLANATION ----
// The subclass's version completely replaces the parent's for that class ->
// the parent's method is simply never reached for that name.
// This is a full override, useful when the subclass's behaviour has nothing
// in common with the parent's version.
// The trap is naming it the same as a parent method by accident -> that
// silently overrides the parent instead of adding a new, separate method.

// ---- CODE ----
class Bird {
  move() {
    return "flies through the air";
  }
}

class Penguin extends Bird {
  move() {
    return "waddles and swims, does not fly";
  }
}

const genericBird = new Bird();
const penguin = new Penguin();

console.log("generic bird:", genericBird.move());
console.log("penguin overrides completely:", penguin.move());

// ---- OUTPUT ----
// generic bird: flies through the air
// penguin overrides completely: waddles and swims, does not fly

// ---- ANSWER ----
// A subclass method with the same name fully replaces the parent's version
// when it does not call super, giving the subclass entirely new behaviour.
