/* =============================================================
   15-Classes-OOP / 08-practice-oop / Q05
   ============================================================= */

// ---- QUESTION ----
// How do you build a Stack class with push, pop, peek, size and isEmpty?

// ---- EXPLANATION ----
// A stack is last-in-first-out, so both the add and the remove happen at the same
// end of the storage array.
// Wrapping a plain array in a class hides the array and exposes only the four
// operations a stack is allowed to have.
// The trap is popping an empty stack -> decide the contract up front; here it
// returns undefined instead of crashing, and isEmpty lets callers avoid it.

// ---- CODE ----
class Stack {
  #items = [];

  push(value) {
    this.#items.push(value);
    return this;
  }

  pop() {
    return this.#items.pop();
  }

  peek() {
    return this.#items[this.#items.length - 1];
  }

  get size() {
    return this.#items.length;
  }

  isEmpty() {
    return this.#items.length === 0;
  }

  toArray() {
    return [...this.#items];
  }
}

const browserHistory = new Stack();
console.log("empty at the start?", browserHistory.isEmpty());

browserHistory.push("home").push("products").push("checkout");
console.log("contents bottom to top:", browserHistory.toArray());
console.log("size:", browserHistory.size);
console.log("peek does not remove:", browserHistory.peek(), "- size still", browserHistory.size);
console.log("popped:", browserHistory.pop());
console.log("popped:", browserHistory.pop());
console.log("contents now:", browserHistory.toArray());
console.log("popped:", browserHistory.pop());
console.log("popping an empty stack gives:", browserHistory.pop());
console.log("empty at the end?", browserHistory.isEmpty());

// ---- OUTPUT ----

// ---- ANSWER ----
// A stack is an array touched only at its top end, wrapped in a class so push,
// pop and peek are the only ways in.
