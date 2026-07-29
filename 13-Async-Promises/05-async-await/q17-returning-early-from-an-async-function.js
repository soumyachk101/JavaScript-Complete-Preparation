/* =============================================================
   13-Async-Promises / 05-async-await / Q17
   ============================================================= */

// ---- QUESTION ----
// What happens to the rest of an async function when you return early?

// ---- EXPLANATION ----
// An early return settles the returned promise straight away and skips every
// later statement, including the awaits - exactly like an early return in a
// normal function. This is the clean way to short-circuit on a cached value or a
// failed validation. The trap is expecting the skipped awaits to still run in the
// background; they were never started.

// ---- CODE ----
function delay(milliseconds, value) {
  return new Promise(function (resolve) {
    setTimeout(function () {
      resolve(value);
    }, milliseconds);
  });
}

const priceCache = { laptop: 999 };

async function getPrice(productName) {
  if (priceCache[productName] !== undefined) {
    console.log("cache hit for", productName, "- skipping the slow lookup");
    return priceCache[productName];
  }

  console.log("cache miss for", productName, "- doing the slow lookup");
  const fetchedPrice = await delay(30, 49);
  priceCache[productName] = fetchedPrice;
  return fetchedPrice;
}

async function runLookups() {
  console.log("laptop price:", await getPrice("laptop"));
  console.log("mouse price :", await getPrice("mouse"));
  console.log("mouse again :", await getPrice("mouse"));
}

runLookups();

// ---- OUTPUT ----
// cache hit for laptop - skipping the slow lookup
// laptop price: 999
// cache miss for mouse - doing the slow lookup
// mouse price : 49
// cache hit for mouse - skipping the slow lookup
// mouse again : 49

// ---- ANSWER ----
// An early return resolves the promise immediately and skips the remaining
// awaits, which makes it a natural cache short-circuit.
