/* =============================================================
   15-Classes-OOP / 08-practice-oop / Q19
   ============================================================= */

// ---- QUESTION ----
// How do you build a singly linked list with add, remove, and toArray?

// ---- EXPLANATION ----
// A linked list stores each value in its own node, and every node points to
// the next one instead of living in a single contiguous array.
// add() walks to the current tail and attaches a new node; remove() walks the
// chain looking for a match and re-links its neighbours around it.
// toArray() is just a walk from head to tail collecting values, useful for
// printing or testing the list without exposing the node structure.

// ---- CODE ----
class ListNode {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class LinkedList {
  #head = null;
  #size = 0;

  add(value) {
    const newNode = new ListNode(value);
    if (this.#head === null) {
      this.#head = newNode;
    } else {
      let current = this.#head;
      while (current.next !== null) {
        current = current.next;
      }
      current.next = newNode;
    }
    this.#size += 1;
    return this;
  }

  remove(value) {
    if (this.#head === null) return false;
    if (this.#head.value === value) {
      this.#head = this.#head.next;
      this.#size -= 1;
      return true;
    }
    let previous = this.#head;
    let current = this.#head.next;
    while (current !== null) {
      if (current.value === value) {
        previous.next = current.next;
        this.#size -= 1;
        return true;
      }
      previous = current;
      current = current.next;
    }
    return false;
  }

  toArray() {
    const values = [];
    let current = this.#head;
    while (current !== null) {
      values.push(current.value);
      current = current.next;
    }
    return values;
  }

  get size() {
    return this.#size;
  }
}

const numberList = new LinkedList();
numberList.add(10).add(20).add(30);
console.log("after adding 10, 20, 30:", numberList.toArray());
console.log("size:", numberList.size);

console.log("removing 20:", numberList.remove(20));
console.log("after removing 20:", numberList.toArray());

console.log("removing a value that is not present:", numberList.remove(999));
console.log("size after removal attempt:", numberList.size);

// ---- OUTPUT ----
// after adding 10, 20, 30: [ 10, 20, 30 ]
// size: 3
// removing 20: true
// after removing 20: [ 10, 30 ]
// removing a value that is not present: false
// size after removal attempt: 2

// ---- ANSWER ----
// A linked list chains nodes with next pointers; add appends at the tail,
// remove re-links around a matched node, and toArray walks the chain into a
// plain array.
