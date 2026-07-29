/* =============================================================
   13-Async-Promises / 05-async-await / Q19
   ============================================================= */

// ---- QUESTION ----
// Can you mix .then chains and `await` in the same code?

// ---- EXPLANATION ----
// Yes, because `await` and .then work on the same promises. You can await the
// result of a chain, or attach .then to the promise an async function returns.
// Mixing is useful for one-off touches like a trailing .catch, but mixing inside
// one function usually hurts readability. The trap is awaiting a chain and also
// attaching .then to it, which makes the reading order confusing.

// ---- CODE ----
function delay(milliseconds, value) {
  return new Promise(function (resolve) {
    setTimeout(function () {
      resolve(value);
    }, milliseconds);
  });
}

async function loadRawPrice() {
  return delay(20, 100);
}

async function buildInvoice() {
  // await a .then chain
  const priceWithTax = await loadRawPrice().then(function (rawPrice) {
    console.log("inside .then, raw price:", rawPrice);
    return rawPrice * 1.2;
  });

  console.log("awaited chain result  :", priceWithTax);
  return "invoice for " + priceWithTax;
}

// attach .then to the promise an async function returns
buildInvoice()
  .then(function (invoiceText) {
    console.log("then on async result  :", invoiceText);
  })
  .catch(function (invoiceError) {
    console.log("never reached:", invoiceError.message);
  });

// ---- OUTPUT ----
// inside .then, raw price: 100
// awaited chain result  : 120
// then on async result  : invoice for 120

// ---- ANSWER ----
// `await` and .then operate on the same promises and mix freely, but keep one
// style inside a single function for readability.
