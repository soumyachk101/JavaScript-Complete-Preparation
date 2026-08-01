/* =============================================================
   15-Classes-OOP / 04-getters-setters-static / Q12
   ============================================================= */

// ---- QUESTION ----
// How do you keep track of how many instances of a class have been created?

// ---- EXPLANATION ----
// A static field is shared across every instance, so incrementing it inside
// the constructor gives a running total that all instances agree on.
// Each `new` call runs the constructor once, so the counter goes up by
// exactly one per instance, no matter which instance you later read it from.
// The trap is making the counter an instance field instead -> then every
// object would only ever see its own value, usually just 1.

// ---- CODE ----
class User {
  static instanceCount = 0;

  constructor(name) {
    this.name = name;
    User.instanceCount += 1;
  }
}

console.log("count before creating any user:", User.instanceCount);

const userOne = new User("Asha");
const userTwo = new User("Ravi");
const userThree = new User("Meera");

console.log("count after creating three users:", User.instanceCount);
console.log("read from any instance's constructor too:", userOne.constructor.instanceCount);

// ---- OUTPUT ----
// count before creating any user: 0
// count after creating three users: 3
// read from any instance's constructor too: 3

// ---- ANSWER ----
// A static field incremented inside the constructor tracks the total number
// of instances created, since all instances share that one field.
