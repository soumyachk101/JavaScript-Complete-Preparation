/* =============================================================
   05-Loops / 07-array-loop-methods / Q21
   ============================================================= */

// ---- QUESTION ----
// Why does await inside forEach not wait?

// ---- EXPLANATION ----
// forEach DISCARDS whatever its callback returns. An async callback
// returns a Promise, but forEach doesn't hold onto it — so forEach itself
// finishes immediately, and your "all done" line prints before the work is
// actually done. To fix it, use for...of + await (one at a time), or build
// promises with map and use Promise.all() (all at once).

// ---- CODE ----
function delayedDouble(inputNumber) {
  return new Promise((resolve) => setTimeout(() => resolve(inputNumber * 2), 10));
}

const numberList = [1, 2, 3];

async function runDemo() {
  // Wrong approach
  numberList.forEach(async (currentNumber) => {
    await delayedDouble(currentNumber);
  });
  console.log("after forEach (work isn't done yet)");

  // Correct approach 1: one at a time
  for (const currentNumber of numberList) {
    const doubledValue = await delayedDouble(currentNumber);
    console.log("Sequential:", doubledValue);
  }

  // Correct approach 2: all at once
  const allDoubledList = await Promise.all(numberList.map(delayedDouble));
  console.log("Promise.all:", allDoubledList);
}

runDemo();

// ---- OUTPUT ----
// after forEach (work isn't done yet)
// Sequential: 2
// Sequential: 4
// Sequential: 6
// Promise.all: [ 2, 4, 6 ]

// ---- ANSWER ----
// forEach doesn't await; use for...of for sequential work, or map + Promise.all for parallel work.
