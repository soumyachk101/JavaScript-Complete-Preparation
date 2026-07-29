/* =============================================================
   06-Functions / 06-callbacks-and-hof / Q12
   ============================================================= */

// ---- QUESTION ----
// How can you flatten callback hell by extracting each step into its own named function?

// ---- BEKKHA (Bangla) ----
// Pyramid theke bachar sohoj upay: protita anonymous callback ke ekta named function
// banao ar sudhu tar naam pathao - nesting sathe sathe flat hoye jay.
// Labh: protita step alada kore test kora jay, stack trace e asol naam dekha jay,
// ar error handling ek jaygay rakha jay (handleStepError).
// Common bug: naam pathanor somoy paren () lagiye deoa - tokhon ekhoni run kore jabe.
// Mone rakho: eta same logic, sudhu shape alada - Promise/async-await er age er step.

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
// __OUTPUT__

// ---- UTTOR (short answer) ----
// Protita callback ke named function banao ar naam pathao - pyramid flat hoye jay.
// Test kora ar error handle kora onek sohoj hoy.
