/* =============================================================
   05-Loops / 07-array-loop-methods / Q21
   ============================================================= */

// ---- QUESTION ----
// Why does await inside forEach not wait?

// ---- BEKKHA (Bangla) ----
// forEach callback-er return value FELE DEY. Async callback ekta Promise
// return kore, kintu forEach seta dhore na — tai forEach sathe sathe sesh
// hoye jay ar tomar "sob done" line age print hoy. Thik korte hole
// for...of + await use koro (ek ek kore), ba map diye promise banie
// Promise.all() koro (ek shathe).

// ---- CODE ----
function delayedDouble(inputNumber) {
  return new Promise((resolve) => setTimeout(() => resolve(inputNumber * 2), 10));
}

const numberList = [1, 2, 3];

async function runDemo() {
  // Bhul upay
  numberList.forEach(async (currentNumber) => {
    await delayedDouble(currentNumber);
  });
  console.log("forEach er por (kaj ekhono sesh hoyni)");

  // Thik upay 1: ek ek kore
  for (const currentNumber of numberList) {
    const doubledValue = await delayedDouble(currentNumber);
    console.log("Sequential:", doubledValue);
  }

  // Thik upay 2: ek shathe
  const allDoubledList = await Promise.all(numberList.map(delayedDouble));
  console.log("Promise.all:", allDoubledList);
}

runDemo();

// ---- OUTPUT ----
// forEach er por (kaj ekhono sesh hoyni)
// Sequential: 2
// Sequential: 4
// Sequential: 6
// Promise.all: [ 2, 4, 6 ]

// ---- UTTOR (short answer) ----
// forEach await kore na; sequential hole for...of, parallel hole map + Promise.all.
