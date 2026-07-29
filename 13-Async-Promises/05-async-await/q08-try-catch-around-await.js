/* =============================================================
   13-Async-Promises / 05-async-await / Q08
   ============================================================= */

// ---- QUESTION ----
// How do you handle a rejected promise when you are using `await`?

// ---- EXPLANATION ----
// A rejected promise makes `await` throw, so ordinary try/catch handles it - the
// same syntax you already use for synchronous errors. The catch block receives
// the rejection reason. The trap is putting the call outside the try block or
// forgetting the try entirely, which turns the rejection into an unhandled one.

// ---- CODE ----
function delay(milliseconds) {
  return new Promise(function (resolve) {
    setTimeout(resolve, milliseconds);
  });
}

async function fetchAccount(accountId) {
  await delay(20);
  if (accountId < 0) {
    throw new Error("account id must not be negative");
  }
  return { accountId: accountId, balance: 250 };
}

async function showAccount(accountId) {
  try {
    const account = await fetchAccount(accountId);
    console.log("loaded account:", JSON.stringify(account));
  } catch (loadError) {
    console.log("caught with try/catch:", loadError.message);
  } finally {
    console.log("finally always runs for id", accountId);
  }
}

async function runBothCases() {
  await showAccount(7);
  await showAccount(-1);
}

runBothCases();

// ---- OUTPUT ----
// loaded account: {"accountId":7,"balance":250}
// finally always runs for id 7
// caught with try/catch: account id must not be negative
// finally always runs for id -1

// ---- ANSWER ----
// A rejection makes `await` throw, so try/catch around the await is the standard
// way to handle it.
