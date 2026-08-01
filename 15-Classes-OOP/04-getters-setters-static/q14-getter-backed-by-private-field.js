/* =============================================================
   15-Classes-OOP / 04-getters-setters-static / Q14
   ============================================================= */

// ---- QUESTION ----
// How do you pair a getter with a private field so outside code can read but
// never directly touch the real value?

// ---- EXPLANATION ----
// The private field (#value) holds the real data and is completely invisible
// outside the class body.
// The public getter is the only window onto it, so reading looks like normal
// property access while the storage stays hidden.
// The trap is naming the getter the same as the private field without the #
// -> that is actually fine and is the standard pattern, since `#score` and
// `score` are different names to JavaScript.

// ---- CODE ----
class GameSession {
  #score = 0;

  addPoints(points) {
    this.#score += points;
  }

  get score() {
    return this.#score;
  }
}

const session = new GameSession();
session.addPoints(10);
session.addPoints(25);

console.log("score via the getter:", session.score);
console.log("direct access to the private field is not valid syntax outside the class");
console.log("score is not a normal own property:", Object.keys(session));

// ---- OUTPUT ----
// score via the getter: 35
// direct access to the private field is not valid syntax outside the class
// score is not a normal own property: []

// ---- ANSWER ----
// The private field stores the real value and the getter is the only public
// way to read it, keeping the storage itself inaccessible from outside.
