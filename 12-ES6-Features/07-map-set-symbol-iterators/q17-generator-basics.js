/* =============================================================
   12-ES6-Features / 07-map-set-symbol-iterators / Q17
   ============================================================= */

// ---- QUESTION ----
// How do you define a generator function with function*, and what happens
// when you call .next() on the generator object it returns?

// ---- EXPLANATION ----
// A function declared with function* does not run its body when called -
// instead it returns a generator object, which is itself an iterator. Each
// call to .next() runs the function until the next yield (or until it
// returns/ends), pausing there and handing back { value, done }: value is
// whatever was yielded (or returned), and done is false while there's more
// to run, true once the function has finished. Calling .next() again resumes
// exactly where it paused, not from the top.

// ---- CODE ----
function* countToThree() {
  console.log("generator started");
  yield 1;
  yield 2;
  yield 3;
  console.log("generator finished");
}

const counterGenerator = countToThree();
console.log("typeof generator object:", typeof counterGenerator);

console.log("first next():", counterGenerator.next());
console.log("second next():", counterGenerator.next());
console.log("third next():", counterGenerator.next());
console.log("fourth next():", counterGenerator.next());

// ---- OUTPUT ----
// typeof generator object: object
// generator started
// first next(): { value: 1, done: false }
// second next(): { value: 2, done: false }
// third next(): { value: 3, done: false }
// generator finished
// fourth next(): { value: undefined, done: true }

// ---- ANSWER ----
// function* returns a paused generator object; each .next() call runs to
// the next yield and returns { value, done }, resuming from that point on
// the following call.
