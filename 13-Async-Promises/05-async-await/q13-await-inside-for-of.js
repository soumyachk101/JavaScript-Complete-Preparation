/* =============================================================
   13-Async-Promises / 05-async-await / Q13
   ============================================================= */

// ---- QUESTION ----
// Does `await` inside a for-of loop really pause each iteration?

// ---- EXPLANATION ----
// Yes. A for-of loop lives inside the async function, so an `await` in the body
// suspends the whole loop until that iteration's promise settles, then the next
// iteration starts. That gives true one-at-a-time processing and lets you keep a
// running total. The cost is time: the loop takes the sum of all the waits.

// ---- CODE ----
function delay(milliseconds, value) {
  return new Promise(function (resolve) {
    setTimeout(function () {
      resolve(value);
    }, milliseconds);
  });
}

async function chargeAmount(amount) {
  await delay(20);
  return amount * 2;
}

async function processInvoices() {
  const invoiceAmounts = [10, 20, 30];
  let runningTotal = 0;

  for (const invoiceAmount of invoiceAmounts) {
    const chargedAmount = await chargeAmount(invoiceAmount);
    runningTotal = runningTotal + chargedAmount;
    console.log("charged", invoiceAmount, "-> running total", runningTotal);
  }

  console.log("loop finished with total:", runningTotal);
}

processInvoices();

// ---- OUTPUT ----
// charged 10 -> running total 20
// charged 20 -> running total 60
// charged 30 -> running total 120
// loop finished with total: 120

// ---- ANSWER ----
// for-of respects `await`, so iterations run strictly one after another and a
// running total stays correct.
