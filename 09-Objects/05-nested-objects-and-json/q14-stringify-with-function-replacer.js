/* =============================================================
   09-Objects / 05-nested-objects-and-json / Q14
   ============================================================= */

// ---- QUESTION ----
// How does a replacer FUNCTION work in JSON.stringify?

// ---- EXPLANATION ----
// The replacer function is called for every key/value pair. Whatever it returns
// is written instead of the original value, and returning undefined drops the
// key completely.
// Real-world use: masking sensitive fields or rounding numbers on the way out.
// The common trap: it is called first with an empty key "" and the whole root
// object. If you forget that case and return something odd there, the entire
// output changes.

// ---- CODE ----
const paymentRecord = {
  cardHolder: "Riya Sen",
  cardNumber: "4111111111111111",
  amount: 1999.456,
  currency: "INR",
};

const maskedJson = JSON.stringify(paymentRecord, (currentKey, currentValue) => {
  if (currentKey === "cardNumber") return "****" + currentValue.slice(-4);
  if (typeof currentValue === "number") return Number(currentValue.toFixed(2));
  return currentValue;
});
console.log("masked =", maskedJson);

const droppedJson = JSON.stringify(paymentRecord, (currentKey, currentValue) =>
  currentKey === "cardNumber" ? undefined : currentValue
);
console.log("key dropped =", droppedJson);

JSON.stringify({ a: 1 }, (currentKey) => {
  console.log("replacer sees key:", JSON.stringify(currentKey));
  return currentKey === "" ? { a: 1 } : 1;
});

// ---- OUTPUT ----
// masked = {"cardHolder":"Riya Sen","cardNumber":"****1111","amount":1999.46,"currency":"INR"}
// key dropped = {"cardHolder":"Riya Sen","amount":1999.456,"currency":"INR"}
// replacer sees key: ""
// replacer sees key: "a"

// ---- ANSWER ----
// It runs for every key/value pair and its return value is serialized instead;
// returning undefined removes the key, and it is called once with key "" for the root.
