/* =============================================================
   15-Classes-OOP / 05-inheritance-and-super / Q12
   ============================================================= */

// ---- QUESTION ----
// What still works, and what is unusual, when a class extends Array?

// ---- EXPLANATION ----
// A class extending Array behaves like a real array -> push, length,
// indexing, and Array.isArray all work exactly as expected, plus you can add
// your own extra methods on top.
// What is unusual is that array-returning methods like map() and filter()
// return a new instance of your subclass by default, not a plain Array,
// which is easy to forget.
// The trap is assuming extending Array is a common pattern -> most codebases
// prefer composition (an internal plain array field) instead, since the
// method behaviour above tends to surprise people.

// ---- CODE ----
class TaggedList extends Array {
  summary() {
    return `${this.length} item(s): ${this.join(", ")}`;
  }
}

const shoppingList = new TaggedList();
shoppingList.push("milk", "bread", "eggs");

console.log("length works like a real array:", shoppingList.length);
console.log("custom method:", shoppingList.summary());
console.log("Array.isArray sees it as an array:", Array.isArray(shoppingList));

const filteredList = shoppingList.filter((item) => item.length > 4);
console.log("filter() result is also a TaggedList:", filteredList instanceof TaggedList);
console.log("filtered summary:", filteredList.summary());

// ---- OUTPUT ----
// length works like a real array: 3
// custom method: 3 item(s): milk, bread, eggs
// Array.isArray sees it as an array: true
// filter() result is also a TaggedList: true
// filtered summary: 1 item(s): bread

// ---- ANSWER ----
// Extending Array keeps all normal array behaviour, but methods like filter()
// unexpectedly return new instances of the subclass instead of a plain Array.
