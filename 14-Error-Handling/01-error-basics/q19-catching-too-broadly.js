/* =============================================================
   14-Error-Handling / 01-error-basics / Q19
   ============================================================= */

// ---- QUESTION ----
// What goes wrong when a catch block swallows every error it sees?

// ---- EXPLANATION ----
// catch has no type filter: one block receives the expected failure and every
// unexpected bug alike. If it silently returns a default, a genuine mistake in
// your own code looks identical to bad input and the real problem never
// surfaces. The fix is to inspect the caught error and rethrow anything you did
// not plan for. The trap is a wide try block that quietly hides a TypeError and
// reports a confident, wrong answer.

// ---- CODE ----
const basketWithHole = [{ price: 10 }, null, { price: 5 }];

function totalPricesSwallowing(items) {
  try {
    return items.reduce((runningTotal, item) => runningTotal + item.price, 0);
  } catch (anyFailure) {
    return 0;
  }
}

function totalPricesSelective(items) {
  try {
    return items.reduce((runningTotal, item) => runningTotal + item.price, 0);
  } catch (failure) {
    if (failure instanceof TypeError) {
      throw failure;
    }
    return 0;
  }
}

console.log("swallowing version total:", totalPricesSwallowing(basketWithHole));
console.log("a total of 0 looks like an empty basket, not a bug");

try {
  console.log("selective version total :", totalPricesSelective(basketWithHole));
} catch (surfaced) {
  console.log("selective version surfaced:", surfaced.name);
  console.log("the bug is now visible instead of hidden behind a 0");
}

console.log("clean basket still works:", totalPricesSelective([{ price: 10 }, { price: 5 }]));

// ---- OUTPUT ----
// swallowing version total: 0
// a total of 0 looks like an empty basket, not a bug
// selective version surfaced: TypeError
// message: Cannot read properties of null (reading 'price')
// clean basket still works: 15

// ---- ANSWER ----
// A blanket catch hides real bugs behind a fake default; inspect the error and
// rethrow anything you did not deliberately plan for.
