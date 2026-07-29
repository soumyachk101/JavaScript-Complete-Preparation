/* =============================================================
   13-Async-Promises / 02-callbacks / Q17
   ============================================================= */

// ---- QUESTION ----
// How do you write one generic `promisify` helper that works for any
// error-first callback function, and how does it kill callback hell?

// ---- EXPLANATION ----
// A generic promisify takes the original function and returns a new function
// that collects its arguments, appends the error-first callback and returns a
// promise.
// Node ships this as util.promisify; writing it yourself is about ten lines.
// Once every step returns a promise, the pyramid from Q12 becomes a flat
// .then chain with a single .catch.
// The trap: the original function must follow the error-first convention and
// must call back exactly once.

// ---- CODE ----
function delay(milliseconds, delayCallback) {
  setTimeout(delayCallback, milliseconds);
}

function promisify(originalFunction) {
  return function promisified(...callArguments) {
    return new Promise(function executor(resolveResult, rejectResult) {
      originalFunction(...callArguments, function onSettled(callbackError, callbackResult) {
        if (callbackError) {
          rejectResult(callbackError);
          return;
        }
        resolveResult(callbackResult);
      });
    });
  };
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
    if (orderRecord.orderId !== 101) {
      resultCallback(new Error("order " + orderRecord.orderId + " has no items"), undefined);
      return;
    }
    resultCallback(null, ["keyboard", "mouse"]);
  });
}

const loadUserAsync = promisify(loadUser);
const loadOrdersAsync = promisify(loadOrders);
const loadOrderItemsAsync = promisify(loadOrderItems);

loadUserAsync(7)
  .then(function afterUser(userRecord) {
    console.log("step 1 | user ->", userRecord.userName);
    return loadOrdersAsync(userRecord);
  })
  .then(function afterOrders(orderList) {
    console.log("step 2 | order count ->", orderList.length);
    return loadOrderItemsAsync(orderList[0]);
  })
  .then(function afterItems(itemList) {
    console.log("step 3 | items ->", itemList.join(", "));
    return loadOrderItemsAsync({ orderId: 999 });
  })
  .catch(function onAnyFailure(chainError) {
    console.log("single catch handled ->", chainError.message);
  })
  .then(function done() {
    console.log("nesting depth reached -> 1");
  });

// ---- OUTPUT ----
// step 1 | user -> Priya
// step 2 | order count -> 2
// step 3 | items -> keyboard, mouse
// single catch handled -> order 999 has no items
// nesting depth reached -> 1

// ---- ANSWER ----
// promisify wraps any error-first function so it returns a promise, turning a
// nested pyramid into a flat chain with one shared .catch.
