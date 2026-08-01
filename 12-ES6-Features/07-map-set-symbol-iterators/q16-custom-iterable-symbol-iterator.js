/* =============================================================
   12-ES6-Features / 07-map-set-symbol-iterators / Q16
   ============================================================= */

// ---- QUESTION ----
// How do you make a plain object iterable so it can be used in a for...of
// loop, by manually implementing Symbol.iterator?

// ---- EXPLANATION ----
// for...of only works on values that follow the iterable protocol: they
// must have a [Symbol.iterator] method that returns an iterator - an object
// with a next() method. Each call to next() must return { value, done },
// where done becomes true once there's nothing left to produce. Any plain
// object can opt into for...of by implementing that method by hand, even
// though it's not an array, Map, or Set.

// ---- CODE ----
const countdownRange = {
  start: 3,
  end: 1,
  [Symbol.iterator]() {
    let current = this.start;
    const end = this.end;
    return {
      next() {
        if (current >= end) {
          const value = current;
          current -= 1;
          return { value, done: false };
        }
        return { value: undefined, done: true };
      },
    };
  },
};

for (const number of countdownRange) {
  console.log("countdown:", number);
}

// ---- OUTPUT ----
// countdown: 3
// countdown: 2
// countdown: 1

// ---- ANSWER ----
// Implementing [Symbol.iterator]() to return an object with a next() method
// that yields { value, done } makes any plain object work with for...of.
