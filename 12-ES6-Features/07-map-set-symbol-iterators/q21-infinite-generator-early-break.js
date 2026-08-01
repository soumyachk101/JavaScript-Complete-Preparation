/* =============================================================
   12-ES6-Features / 07-map-set-symbol-iterators / Q21
   ============================================================= */

// ---- QUESTION ----
// How do you write a generator that yields values forever, and safely
// consume only the first few values without the script hanging?

// ---- EXPLANATION ----
// A generator's body only advances when .next() is called, so a while(true)
// loop with a yield inside it is perfectly safe to define - it never
// actually runs to completion in one go, it just pauses at each yield and
// waits. As long as the CONSUMER stops asking for more values (a manual
// loop with a length check, or a for...of with a break), the infinite
// source never blocks the script; it simply never gets asked to produce a
// value past the point you stopped.

// ---- CODE ----
function* naturalNumbers() {
  let current = 1;
  while (true) {
    yield current;
    current += 1;
  }
}

const numberSource = naturalNumbers();
const firstFiveNumbers = [];
while (firstFiveNumbers.length < 5) {
  const { value } = numberSource.next();
  firstFiveNumbers.push(value);
}
console.log("first five from a manual loop:", firstFiveNumbers);

const firstFiveViaForOf = [];
for (const number of naturalNumbers()) {
  if (number > 5) {
    break;
  }
  firstFiveViaForOf.push(number);
}
console.log("first five from for...of with break:", firstFiveViaForOf);

console.log("script halted cleanly - the infinite generator was simply never asked for more values");

// ---- OUTPUT ----
// first five from a manual loop: [ 1, 2, 3, 4, 5 ]
// first five from for...of with break: [ 1, 2, 3, 4, 5 ]
// script halted cleanly - the infinite generator was simply never asked for more values

// ---- ANSWER ----
// while(true) { yield ...; } is safe inside a generator because it only
// advances on demand; stopping the consumer (a length check or a for...of
// break) halts the script without ever exhausting the infinite source.
