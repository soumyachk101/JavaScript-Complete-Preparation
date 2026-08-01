/* =============================================================
   12-ES6-Features / 08-modern-syntax-round-up / Q01
   ============================================================= */

// ---- QUESTION ----
// How do you safely read a possibly-missing nested property, call a
// possibly-missing method, or index a possibly-missing array without the
// code throwing a TypeError?

// ---- EXPLANATION ----
// Optional chaining `?.` short-circuits to `undefined` the moment the value
// on its left is `null` or `undefined`, instead of throwing. It works on
// property access (`user?.address?.city`), method calls (`user?.greet?.()`),
// and computed/array access (`list?.[0]`). The old workaround was chaining
// `&&` checks at every level, which is verbose and re-evaluates `user` three
// times. Trap: `?.` only guards against null/undefined - if `user.address`
// is `0` or `""`, chaining still proceeds normally past it.

// ---- CODE ----
const userWithAddress = { address: { city: "Kolkata" } };
const userWithoutAddress = { name: "Anonymous" };

// old pattern: manual && chaining
const cityOldWay =
  userWithoutAddress &&
  userWithoutAddress.address &&
  userWithoutAddress.address.city;
console.log("old && chaining result:", cityOldWay);

// new pattern: optional chaining
const cityNewWay = userWithoutAddress?.address?.city;
console.log("optional chaining result:", cityNewWay);
console.log("works normally when present:", userWithAddress?.address?.city);

// optional call
const speaker = {
  greet() {
    return "hello";
  },
};
const silentSpeaker = {};
console.log("method present, called:", speaker.greet?.());
console.log("method missing, no throw:", silentSpeaker.greet?.());

// optional index access
const maybeList = null;
console.log("array index on null, no throw:", maybeList?.[0]);
const realList = [10, 20, 30];
console.log("array index on real list:", realList?.[0]);

try {
  // without ?. this line would throw
  console.log(userWithoutAddress.address.city);
} catch (error) {
  console.log("without ?. it throws:", error.message);
}

// ---- OUTPUT ----
// old && chaining result: undefined
// optional chaining result: undefined
// works normally when present: Kolkata
// method present, called: hello
// method missing, no throw: undefined
// array index on null, no throw: undefined
// array index on real list: 10
// without ?. it throws: Cannot read properties of undefined (reading 'city')

// ---- ANSWER ----
// `?.` reads a chain and returns undefined the instant a null/undefined link
// is hit, replacing verbose manual && guards on properties, calls, and index access.
