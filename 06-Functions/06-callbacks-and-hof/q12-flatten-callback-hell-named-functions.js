/* =============================================================
   06-Functions / 06-callbacks-and-hof / Q12
   ============================================================= */

// ---- QUESTION ----
// How can you flatten callback hell by extracting each step into its own named function?

// ---- EXPLANATION ----
// An easy way to avoid the pyramid: turn each anonymous callback into a named
// function and just pass its name - the nesting flattens immediately.
// Benefits: each step can be tested separately, the real name shows in stack
// traces, and error handling can be kept in one place (handleStepError).
// Common bug: adding parentheses () when passing the name - then it runs immediately.
// Remember: this is the same logic, just a different shape - a step before Promises/async-await.

// ---- CODE ----
function loginUser(userName, resultCallback) {
  setTimeout(() => resultCallback(null, { userId: 7, userName: userName }), 20);
}

function fetchOrders(userId, resultCallback) {
  setTimeout(() => resultCallback(null, [{ orderId: 101, amount: 250 }]), 20);
}

function fetchOrderItems(orderId, resultCallback) {
  setTimeout(() => resultCallback(null, ["pen", "notebook", "eraser"]), 20);
}

function handleStepError(stepName, errorObject) {
  console.log("step " + stepName + " failed:", errorObject.message);
}

function onLoginDone(loginError, loggedInUser) {
  if (loginError) return handleStepError("login", loginError);
  console.log("step 1 - logged in as", loggedInUser.userName);
  fetchOrders(loggedInUser.userId, onOrdersDone);
}

function onOrdersDone(ordersError, orderList) {
  if (ordersError) return handleStepError("orders", ordersError);
  console.log("step 2 - first order id:", orderList[0].orderId);
  fetchOrderItems(orderList[0].orderId, onItemsDone);
}

function onItemsDone(itemsError, itemList) {
  if (itemsError) return handleStepError("items", itemsError);
  console.log("step 3 - items:", itemList.join(", "));
  console.log("flat code - every step sits at the same indentation level");
}

console.log("starting the flattened flow ...");
loginUser("soumya", onLoginDone);
console.log("sync code finished");

// ---- OUTPUT ----
// starting the flattened flow ...
// sync code finished
// step 1 - logged in as soumya
// step 2 - first order id: 101
// step 3 - items: pen, notebook, eraser
// flat code - every step sits at the same indentation level

// ---- ANSWER ----
// Turn each callback into a named function and pass its name - the pyramid flattens.
// Testing and error handling become much easier.
