/* =============================================================
   09-Objects / 03-object-static-methods / Q23
   ============================================================= */

// ---- QUESTION ----
// What can structuredClone() NOT copy?

// ---- EXPLANATION ----
// structuredClone can't copy functions — passing one throws a DataCloneError.
// Getters/setters are also lost, only their current value gets copied.
// The prototype is lost too — the clone comes back as a plain object (a
// class instance loses its class).
// So it's perfect for data, but not for objects that carry behavior.

// ---- CODE ----
const withFunction = { data: 1, doWork() { return "work"; } };
try {
  structuredClone(withFunction);
} catch (cloneError) {
  console.log("error with a function =", cloneError.name);
}

const withGetter = {
  firstName: "Soumya",
  get shoutName() {
    return this.firstName.toUpperCase();
  },
};
const clonedGetter = structuredClone(withGetter);
console.log("getter's value got copied =", clonedGetter.shoutName);
withGetter.firstName = "Riya";
console.log("changing the original doesn't change the clone =", clonedGetter.shoutName);

class SimpleTag { constructor(label) { this.label = label; } }
const clonedTag = structuredClone(new SimpleTag("x"));
console.log("is the class preserved? ->", clonedTag instanceof SimpleTag);

// ---- OUTPUT ----
// error with a function = DataCloneError
// getter's value got copied = SOUMYA
// changing the original doesn't change the clone = SOUMYA
// is the class preserved? -> false

// ---- ANSWER ----
// It errors on functions, and loses getters and the prototype — only plain data is copied.
