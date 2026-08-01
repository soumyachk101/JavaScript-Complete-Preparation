/* =============================================================
   13-Async-Promises / 08-practice-async / Q15
   ============================================================= */

// ---- QUESTION ----
// A legacy API takes (args..., callback) and callbacks nest inside callbacks
// to sequence two dependent calls - how do you turn that into flat async/await?

// ---- EXPLANATION ----
// Each callback-based function gets wrapped once in a Promise: call it with a
// callback that rejects on error and resolves on success. Once every legacy
// call has that wrapper, an async function can await them one after another
// with no nesting at all, and errors surface through normal try/catch instead
// of an `if (err) return callback(err)` check at every level.

// ---- CODE ----
function legacyGetUser(userId, callback) {
  setTimeout(() => {
    callback(null, { userId, name: "user-" + userId });
  }, 15);
}

function legacyGetOrders(userId, callback) {
  setTimeout(() => {
    callback(null, ["order-A", "order-B"]);
  }, 15);
}

// The original nested style - a callback pyramid.
function loadUserWithOrdersCallbackStyle(userId, callback) {
  legacyGetUser(userId, (userError, user) => {
    if (userError) return callback(userError);
    legacyGetOrders(user.userId, (ordersError, orders) => {
      if (ordersError) return callback(ordersError);
      callback(null, { user, orders });
    });
  });
}

// One-time promise wrappers around the legacy callback API.
function getUser(userId) {
  return new Promise((resolve, reject) => {
    legacyGetUser(userId, (error, user) => (error ? reject(error) : resolve(user)));
  });
}

function getOrders(userId) {
  return new Promise((resolve, reject) => {
    legacyGetOrders(userId, (error, orders) => (error ? reject(error) : resolve(orders)));
  });
}

// The flat async/await style built on top of the wrappers.
async function loadUserWithOrdersAsyncStyle(userId) {
  const user = await getUser(userId);
  const orders = await getOrders(user.userId);
  return { user, orders };
}

async function main() {
  const callbackStyleResult = await new Promise((resolve) => {
    loadUserWithOrdersCallbackStyle(5, (error, data) => resolve(data));
  });
  console.log("callback style   :", JSON.stringify(callbackStyleResult));

  const asyncStyleResult = await loadUserWithOrdersAsyncStyle(5);
  console.log("async/await style:", JSON.stringify(asyncStyleResult));
}

main();

// ---- OUTPUT ----
// callback style   : {"user":{"userId":5,"name":"user-5"},"orders":["order-A","order-B"]}
// async/await style: {"user":{"userId":5,"name":"user-5"},"orders":["order-A","order-B"]}

// ---- ANSWER ----
// Wrap each callback-based call in a Promise once, then await them in
// sequence - the nesting disappears and errors flow through try/catch.
