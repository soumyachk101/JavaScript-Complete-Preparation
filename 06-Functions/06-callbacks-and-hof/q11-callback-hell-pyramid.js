/* =============================================================
   06-Functions / 06-callbacks-and-hof / Q11
   ============================================================= */

// ---- QUESTION ----
// What is callback hell (the pyramid of doom), and why does deep nesting of asynchronous callbacks become hard to maintain?

// ---- BEKKHA (Bangla) ----
// Jokhon ekta async kaj sesh hoyar por r ekta, tar por r ekta - protibar callback er
// bhitore callback likhle code dan dike pyramid er moto helte thake.
// Ei ke callback hell ba pyramid of doom bole.
// Somossa: protita level e alada error check lagbe, indentation baare, test kora kothin,
// ar ekta callback bhul kore duibar call korle bug dhora jay na.
// Common bug: bhitorer level e error handle na kore chup chap gile phela.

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
// __OUTPUT__

// ---- UTTOR (short answer) ----
// Nested callback er por callback = pyramid of doom, dan dike helte thake.
// Porte, test korte ar error handle korte kothin hoy.
