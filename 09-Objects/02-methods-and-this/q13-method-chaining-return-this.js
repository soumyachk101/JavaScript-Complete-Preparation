/* =============================================================
   09-Objects / 02-methods-and-this / Q13
   ============================================================= */

// ---- QUESTION ----
// How do you build method chaining like obj.a().b().c()?

// ---- EXPLANATION ----
// Chaining has one requirement: every method must end with `return this;`.
// Because .b() runs on the result of the a() call — if the result isn't
// the object, it crashes.
// Returning this makes the result the same object again, so the chain keeps going.
// jQuery and the builder pattern are both built entirely on this trick.

// ---- CODE ----
const textBuilder = {
  contentValue: "",
  addWord(newWord) {
    this.contentValue += newWord + " ";
    return this;
  },
  makeUpperCase() {
    this.contentValue = this.contentValue.toUpperCase();
    return this;
  },
  trimEnds() {
    this.contentValue = this.contentValue.trim();
    return this;
  },
};

const finalText = textBuilder.addWord("javascript").addWord("objects").makeUpperCase().trimEnds();
console.log("result =", finalText.contentValue);
console.log("same object at the end of the chain ->", finalText === textBuilder);

// ---- OUTPUT ----
// result = JAVASCRIPT OBJECTS
// same object at the end of the chain -> true

// ---- ANSWER ----
// Chaining works when every method does `return this`.
