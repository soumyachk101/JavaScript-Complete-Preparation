/* =============================================================
   15-Classes-OOP / 08-practice-oop / Q07
   ============================================================= */

// ---- QUESTION ----
// How does a Queue class differ from a Stack, and how do you build one?

// ---- EXPLANATION ----
// A queue is first-in-first-out: you add at the back and remove from the front,
// so the two operations touch opposite ends of the storage.
// That single difference turns "undo history" into "waiting line", which is why
// the two classes share almost all their code but never the same use case.
// The trap is using shift() on a huge queue -> it is O(n) because every remaining
// item slides down one slot; for a teaching-size queue that is fine.

// ---- CODE ----
class Queue {
  #items = [];

  enqueue(value) {
    this.#items.push(value);
    return this;
  }

  dequeue() {
    return this.#items.shift();
  }

  front() {
    return this.#items[0];
  }

  get size() {
    return this.#items.length;
  }

  toArray() {
    return [...this.#items];
  }
}

const supportQueue = new Queue();
supportQueue.enqueue("Soumya").enqueue("Riya").enqueue("Arjun");

console.log("waiting line front to back:", supportQueue.toArray());
console.log("who is next?", supportQueue.front());
console.log("served:", supportQueue.dequeue());
console.log("served:", supportQueue.dequeue());
supportQueue.enqueue("Meera");
console.log("line after one more joined:", supportQueue.toArray());
console.log("served:", supportQueue.dequeue());
console.log("served:", supportQueue.dequeue());
console.log("dequeue on an empty queue gives:", supportQueue.dequeue());
console.log("size at the end:", supportQueue.size);

// ---- OUTPUT ----

// ---- ANSWER ----
// A queue adds at the back with push and removes from the front with shift, so the
// first item in is the first item out.
