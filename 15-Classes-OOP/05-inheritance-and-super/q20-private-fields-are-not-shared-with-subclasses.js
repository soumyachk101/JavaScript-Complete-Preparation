/* =============================================================
   15-Classes-OOP / 05-inheritance-and-super / Q20
   ============================================================= */

// ---- QUESTION ----
// Can a subclass read or change a private field declared in its parent
// class?

// ---- EXPLANATION ----
// A private field is scoped to the exact class body that declares it, not to
// the whole inheritance chain -> a subclass has no syntax that can reach
// #fieldName from a different class body, even its own parent's.
// The subclass has to go through whatever public methods or getters the
// parent chose to expose, exactly like completely unrelated outside code
// would.
// The trap is assuming private works like `protected` in other languages ->
// JavaScript's # gives no special access to subclasses at all.

// ---- CODE ----
class Account {
  #balance;

  constructor(balance) {
    this.#balance = balance;
  }

  get balance() {
    return this.#balance;
  }
}

class SavingsAccount extends Account {
  showBalanceDirectly() {
    // this.#balance would be a SyntaxError here -> #balance belongs to
    // Account's class body, not SavingsAccount's, so it must go through the
    // inherited public getter instead
    return this.balance;
  }
}

const savings = new SavingsAccount(1000);
console.log("subclass reads the private field only through the public getter:", savings.showBalanceDirectly());

// ---- OUTPUT ----
// subclass reads the private field only through the public getter: 1000

// ---- ANSWER ----
// Private fields belong to the class body that declares them; a subclass can
// only reach that data through the parent's own public methods or getters.
