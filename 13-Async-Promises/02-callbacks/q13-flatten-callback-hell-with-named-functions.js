/* =============================================================
   13-Async-Promises / 02-callbacks / Q13
   ============================================================= */

// ---- QUESTION ----
// How do you flatten a callback pyramid without introducing promises?

// ---- EXPLANATION ----
// Pull each anonymous callback out into a named top-level function and pass it
// by name. The nesting disappears, every step gets a searchable name in stack
// traces, and each step becomes independently testable.
// A single shared error handler removes the duplicated `if (error)` blocks.
// The trap: flattening does not remove the ordering constraint - the steps
// still run one after another, they just read like a list.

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

function reportFailure(stepName, stepError) {
  console.log("step failed ->", stepName, "|", stepError.message);
}

function onUserLoaded(userError, userRecord) {
  if (userError) return reportFailure("loadUser", userError);
  console.log("step 1 | user ->", userRecord.userName);
  loadOrders(userRecord, onOrdersLoaded);
}

function onOrdersLoaded(orderError, orderList) {
  if (orderError) return reportFailure("loadOrders", orderError);
  console.log("step 2 | order count ->", orderList.length);
  loadOrderItems(orderList[0], onItemsLoaded);
}

function onItemsLoaded(itemError, itemList) {
  if (itemError) return reportFailure("loadOrderItems", itemError);
  console.log("step 3 | items ->", itemList.join(", "));
  console.log("nesting depth reached -> 1");
}

loadUser(7, onUserLoaded);

// ---- OUTPUT ----
// step 1 | user -> Priya
// step 2 | order count -> 2
// step 3 | items -> keyboard, mouse
// nesting depth reached -> 1

// ---- ANSWER ----
// Name each callback and pass it by reference: the pyramid becomes a flat list
// of steps with one shared error reporter.
