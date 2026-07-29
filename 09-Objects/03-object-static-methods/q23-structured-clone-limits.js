/* =============================================================
   09-Objects / 03-object-static-methods / Q23
   ============================================================= */

// ---- QUESTION ----
// What can structuredClone() NOT copy?

// ---- BEKKHA (Bangla) ----
// structuredClone function copy korte pare na - function pele DataCloneError chhore.
// Getter/setter-o hariye jay, sudhu tader current value copy hoy.
// Prototype-o thake na, clone plain object hoye ashe (class instance hole class hariye jay).
// Tai data-r jonno perfect, behaviour-wala object-er jonno noy.

// ---- CODE ----
const withFunction = { data: 1, doWork() { return "kaj"; } };
try {
  structuredClone(withFunction);
} catch (cloneError) {
  console.log("function-e error =", cloneError.name);
}

const withGetter = {
  firstName: "Soumya",
  get shoutName() {
    return this.firstName.toUpperCase();
  },
};
const clonedGetter = structuredClone(withGetter);
console.log("getter-er value copy holo =", clonedGetter.shoutName);
withGetter.firstName = "Riya";
console.log("original bodlale clone bodlay na =", clonedGetter.shoutName);

class SimpleTag { constructor(label) { this.label = label; } }
const clonedTag = structuredClone(new SimpleTag("x"));
console.log("class ekhono ache? ->", clonedTag instanceof SimpleTag);

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// Function-e error dey, getter ar prototype hariye jay - sudhu plain data copy hoy.
