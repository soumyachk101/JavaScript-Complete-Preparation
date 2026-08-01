/* =============================================================
   15-Classes-OOP / 06-encapsulation-and-private / Q12
   ============================================================= */

// ---- QUESTION ----
// Before # existed, how did closures give objects the same kind of privacy?

// ---- EXPLANATION ----
// A closure-based "class" is really a factory function -> the private data
// lives as a local variable inside the function, and the returned object's
// methods keep access to it through their closure, forever.
// Nothing outside that function can ever reach the local variable directly,
// so it is genuinely private, just implemented completely differently from
// #fields.
// The tradeoff is that every object built this way gets its own fresh copies
// of the methods (like the arrow-class-field cost from folder 03), while real
// class methods with #fields still share one method on the prototype.

// ---- CODE ----
function createCounter(startingValue) {
  let count = startingValue; // private via closure, not via #

  return {
    increment() {
      count += 1;
      return count;
    },
    current() {
      return count;
    },
  };
}

const counterOne = createCounter(0);
counterOne.increment();
counterOne.increment();
console.log("closure-based counter:", counterOne.current());
console.log("no way to reach the local variable from outside:", counterOne.count);

class HashCounter {
  #count;
  constructor(startingValue) {
    this.#count = startingValue;
  }
  increment() {
    this.#count += 1;
    return this.#count;
  }
  current() {
    return this.#count;
  }
}

const counterTwo = new HashCounter(0);
counterTwo.increment();
counterTwo.increment();
console.log("#field-based counter, same behaviour:", counterTwo.current());

// ---- OUTPUT ----
// closure-based counter: 2
// no way to reach the local variable from outside: undefined
// #field-based counter, same behaviour: 2

// ---- ANSWER ----
// A closure hides data as a local variable only the returned methods can
// reach, giving the same effective privacy as #fields but via a different
// mechanism, and without shared prototype methods.
