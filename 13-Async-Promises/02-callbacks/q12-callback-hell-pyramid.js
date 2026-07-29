/* =============================================================
   13-Async-Promises / 02-callbacks / Q12
   ============================================================= */

// ---- QUESTION ----
// What is "callback hell" and what actually makes the pyramid of doom painful?

// ---- EXPLANATION ----
// When each async step needs the result of the previous one, every step nests
// inside the callback of the one before it, so indentation grows with the
// number of steps.
// The real pain is not the shape: it is that error handling must be repeated
// at every level, and one forgotten check silently swallows a failure.
// The trap: the code still works - it is maintenance, not correctness, that
// degrades first.

// ---- CODE ----
function delay(milliseconds, delayCallback) {
  setTimeout(delayCallback, milliseconds);
}

function loadUser(userId, resultCallback) {
  delay(5, function respond() {
    resultCallback(null, { userId: userId, userName: "Priya" });
  });
}

function loadOrders(userRecord, resultCallback) {
  delay(5, function respond() {
    resultCallback(null, [{ orderId: 101 }, { orderId: 102 }]);
  });
}

function loadOrderItems(orderRecord, resultCallback) {
  delay(5, function respond() {
    resultCallback(null, ["keyboard", "mouse"]);
  });
}

// The pyramid: notice the repeated error checks and the growing indentation.
loadUser(7, function afterUser(userError, userRecord) {
  if (userError) {
    console.log("user step failed ->", userError.message);
    return;
  }
  console.log("step 1 | user ->", userRecord.userName);

  loadOrders(userRecord, function afterOrders(orderError, orderList) {
    if (orderError) {
      console.log("orders step failed ->", orderError.message);
      return;
    }
    console.log("step 2 | order count ->", orderList.length);

    loadOrderItems(orderList[0], function afterItems(itemError, itemList) {
      if (itemError) {
        console.log("items step failed ->", itemError.message);
        return;
      }
      console.log("step 3 | items ->", itemList.join(", "));
      console.log("nesting depth reached -> 3");
    });
  });
});

// ---- OUTPUT ----
// step 1 | user -> Priya
// step 2 | order count -> 2
// step 3 | items -> keyboard, mouse
// nesting depth reached -> 3

// ---- ANSWER ----
// Callback hell is dependent async steps nested inside each other; the cost is
// duplicated error handling at every level, not just the indentation.
