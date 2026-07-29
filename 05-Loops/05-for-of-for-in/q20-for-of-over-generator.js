/* =============================================================
   05-Loops / 05-for-of-for-in / Q20
   ============================================================= */

// ---- QUESTION ----
// Can for...of loop over a generator function?

// ---- EXPLANATION ----
// Yes - calling a generator (declared with function*) returns an object that
// is already iterable, so for...of consumes it directly.
// Each yield hands one value to the loop and pauses the function right there;
// the next pass resumes from that exact line, keeping local state alive.
// Values are produced one at a time, so a generator can describe a long or
// even endless sequence without building the whole list in memory.
// break stops the loop and the generator is finished, nothing else runs.

// ---- CODE ----
function* countdownFrom(startNumber) {
  let currentNumber = startNumber;
  while (currentNumber > 0) {
    yield currentNumber;
    currentNumber = currentNumber - 1;
  }
  console.log("generator finished");
}

for (const tickValue of countdownFrom(3)) {
  console.log("tick:", tickValue);
}

function* endlessEvenNumbers() {
  let currentNumber = 0;
  while (true) {
    yield currentNumber;
    currentNumber = currentNumber + 2;
  }
}

for (const evenNumber of endlessEvenNumbers()) {
  if (evenNumber > 8) {
    break;
  }
  console.log("even:", evenNumber);
}

console.log("collected:", [...countdownFrom(2)].join(", "));

// ---- OUTPUT ----
// tick: 3
// tick: 2
// tick: 1
// generator finished
// even: 0
// even: 2
// even: 4
// even: 6
// even: 8
// generator finished
// collected: 2, 1

// ---- ANSWER ----
// Yes - a generator object is iterable, so for...of pulls one yielded value
// per pass and break ends both the loop and the generator.
