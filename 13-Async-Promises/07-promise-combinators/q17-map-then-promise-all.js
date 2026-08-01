/* =============================================================
   13-Async-Promises / 07-promise-combinators / Q17
   ============================================================= */

// ---- QUESTION ----
// What is the standard pattern for turning an array of ids into an array of
// results, where each id needs its own async lookup?

// ---- EXPLANATION ----
// `array.map` is synchronous, so mapping each id to an async call starts every
// call immediately and gives back an array of promises, not an array of
// results. Passing that array of promises to Promise.all is what actually
// waits for them and unwraps the values, in the same order as the input.
// Trap: forgetting the final Promise.all and awaiting the array of promises
// directly, which just resolves to the array of promises itself.

// ---- CODE ----
function delay(milliseconds, valueToResolve) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(valueToResolve), milliseconds);
  });
}

function fetchProductById(productId) {
  return delay(20, { productId, name: "product-" + productId });
}

async function main() {
  const productIds = [101, 102, 103, 104];

  const pendingLookups = productIds.map((productId) => fetchProductById(productId));
  console.log("map result is an array of promises:", pendingLookups.every((item) => item instanceof Promise));

  const products = await Promise.all(pendingLookups);
  console.log("resolved products:", JSON.stringify(products));
  console.log("order matches input ids:", products.every((product, index) => product.productId === productIds[index]));
}

main();

// ---- OUTPUT ----
// map result is an array of promises: true
// resolved products: [{"productId":101,"name":"product-101"},{"productId":102,"name":"product-102"},{"productId":103,"name":"product-103"},{"productId":104,"name":"product-104"}]
// order matches input ids: true

// ---- ANSWER ----
// array.map(asyncFn) fires every call at once and returns promises; wrapping
// that array in Promise.all is what waits for and unwraps the real results.
