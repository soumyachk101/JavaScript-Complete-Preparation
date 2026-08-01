/* =============================================================
   12-ES6-Features / 07-map-set-symbol-iterators / Q20
   ============================================================= */

// ---- QUESTION ----
// Does the spread operator work on a custom iterable object, not just
// arrays?

// ---- EXPLANATION ----
// Spread (...) is not array-specific - it works on anything that implements
// the iterable protocol (has a [Symbol.iterator] method), because spread
// and for...of use that exact same protocol under the hood. That means a
// custom object made iterable via Symbol.iterator (manually, as in Q16, or
// via a generator, as in Q19) can be spread into an array, passed through
// Array.from, or even destructured, exactly like a real array or a Map/Set.

// ---- CODE ----
const glowingLetters = {
  letters: ["g", "l", "o", "w"],
  *[Symbol.iterator]() {
    for (const letter of this.letters) {
      yield letter.toUpperCase();
    }
  },
};

console.log("spread of custom iterable:", [...glowingLetters]);
console.log("Array.from also works:", Array.from(glowingLetters));

const [firstLetter, ...restLetters] = glowingLetters;
console.log("destructuring works too:", firstLetter, restLetters);

// ---- OUTPUT ----
// spread of custom iterable: [ 'G', 'L', 'O', 'W' ]
// Array.from also works: [ 'G', 'L', 'O', 'W' ]
// destructuring works too: G [ 'L', 'O', 'W' ]

// ---- ANSWER ----
// Spread and destructuring both rely on the iterable protocol, so any
// object with a [Symbol.iterator] can be spread with [...obj], not just
// real arrays.
