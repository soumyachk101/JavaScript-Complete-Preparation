/* =============================================================
   12-ES6-Features / 07-map-set-symbol-iterators / Q19
   ============================================================= */

// ---- QUESTION ----
// How can a generator function replace the manual Symbol.iterator
// implementation from Q16 for the same kind of custom iterable object?

// ---- EXPLANATION ----
// A generator function already returns something that satisfies the
// iterator protocol - calling it gives an object with a working next() that
// returns { value, done } on its own. So instead of manually building and
// returning that object (as Q16 did), [Symbol.iterator] can simply BE a
// generator method (using * before the method name), and a plain loop with
// yield replaces all of the hand-written next()/done bookkeeping.

// ---- CODE ----
const countdownRangeWithGenerator = {
  start: 3,
  end: 1,
  *[Symbol.iterator]() {
    for (let current = this.start; current >= this.end; current -= 1) {
      yield current;
    }
  },
};

for (const number of countdownRangeWithGenerator) {
  console.log("countdown:", number);
}

console.log("Q16 needed a hand-written next() that tracked 'current' and returned done itself;");
console.log("this generator version just loops and yields - the same result with far less code.");

// ---- OUTPUT ----
// countdown: 3
// countdown: 2
// countdown: 1
// Q16 needed a hand-written next() that tracked 'current' and returned done itself;
// this generator version just loops and yields - the same result with far less code.

// ---- ANSWER ----
// Making [Symbol.iterator] a generator method (*[Symbol.iterator]() { ...
// yield ... }) gets the iterator protocol for free, replacing Q16's
// hand-written next()/done object with a short loop.
