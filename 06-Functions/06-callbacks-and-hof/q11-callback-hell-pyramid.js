/* =============================================================
   06-Functions / 06-callbacks-and-hof / Q11
   ============================================================= */

// ---- QUESTION ----
// What is callback hell (the pyramid of doom), and why does deep nesting of asynchronous callbacks become hard to maintain?

// ---- EXPLANATION ----
// When one async task finishes and another begins, and then another - writing
// a callback inside a callback each time makes the code drift to the right like a pyramid.
// This is called callback hell or the pyramid of doom.
// Problem: each level needs its own error check, indentation grows, testing
// becomes difficult, and if a callback is accidentally called twice, the bug is hard to catch.
// Common bug: silently swallowing errors at an inner level without handling them.

// ---- CODE ----
function loginUser(userName, resultCallback) {
  setTimeout(() => resultCallback(null, { userId: 7, userName: userName }), 20);
}

function fetchOrders(userId, resultCallback) {
  setTimeout(() => resultCallback(null, [{ orderId: 101, amount: 250 }, { orderId: 102, amount: 150 }]), 20);
}

function fetchOrderItems(orderId, resultCallback) {
  setTimeout(() => resultCallback(null, ["pen", "notebook"]), 20);
}

function calculateShipping(itemList, resultCallback) {
  setTimeout(() => resultCallback(null, itemList.length * 30), 20);
}

console.log("starting the pyramid ...");

loginUser("soumya", function (loginError, loggedInUser) {
  if (loginError) {
    console.log("login failed:", loginError.message);
    return;
  }
  console.log("step 1 - logged in as", loggedInUser.userName);
  fetchOrders(loggedInUser.userId, function (ordersError, orderList) {
    if (ordersError) {
      console.log("orders failed:", ordersError.message);
      return;
    }
    console.log("step 2 - orders found:", orderList.length);
    fetchOrderItems(orderList[0].orderId, function (itemsError, itemList) {
      if (itemsError) {
        console.log("items failed:", itemsError.message);
        return;
      }
      console.log("step 3 - items in first order:", itemList.join(", "));
      calculateShipping(itemList, function (shippingError, shippingCost) {
        if (shippingError) {
          console.log("shipping failed:", shippingError.message);
          return;
        }
        console.log("step 4 - shipping cost:", shippingCost);
        console.log("notice how far right this code has drifted - that is the pyramid of doom");
      });
    });
  });
});

console.log("sync code finished, pyramid is still running");

// ---- OUTPUT ----
// starting the pyramid ...
// sync code finished, pyramid is still running
// step 1 - logged in as soumya
// step 2 - orders found: 2
// step 3 - items in first order: pen, notebook
// step 4 - shipping cost: 60
// notice how far right this code has drifted - that is the pyramid of doom

// ---- ANSWER ----
// Callback after nested callback = pyramid of doom, drifting to the right.
// Reading, testing, and error handling all become difficult.
