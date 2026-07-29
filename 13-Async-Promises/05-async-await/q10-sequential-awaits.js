/* =============================================================
   13-Async-Promises / 05-async-await / Q10
   ============================================================= */

// ---- QUESTION ----
// What does a series of `await` statements one after another actually do?

// ---- EXPLANATION ----
// Each `await` waits for its promise to settle before the next line starts, so
// the operations run strictly one after another. That is exactly what you want
// when step two needs the result of step one. The trap is using this shape for
// independent work, where it makes the total wait the sum of every step instead
// of the longest one.

// ---- CODE ----
function delay(milliseconds, value) {
  return new Promise(function (resolve) {
    setTimeout(function () {
      resolve(value);
    }, milliseconds);
  });
}

async function loadUserThenOrders() {
  console.log("step 1: loading user");
  const userRecord = await delay(30, { userId: 1, name: "Ada" });
  console.log("step 1 done  :", userRecord.name);

  console.log("step 2: loading orders for user", userRecord.userId);
  const orderList = await delay(30, ["order-a", "order-b"]);
  console.log("step 2 done  :", orderList.join(", "));

  console.log("step 3: each step waited for the previous one:", true);
  return orderList.length;
}

loadUserThenOrders().then(function (orderCount) {
  console.log("total orders :", orderCount);
});

// ---- OUTPUT ----
// step 1: loading user
// step 1 done  : Ada
// step 2: loading orders for user 1
// step 2 done  : order-a, order-b
// step 3: each step waited for the previous one: true
// total orders : 2

// ---- ANSWER ----
// Consecutive awaits run steps strictly in order - correct when a step depends on
// the previous one, wasteful when the steps are independent.
