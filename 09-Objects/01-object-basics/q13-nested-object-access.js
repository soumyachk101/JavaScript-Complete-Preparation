/* =============================================================
   09-Objects / 01-object-basics / Q13
   ============================================================= */

// ---- QUESTION ----
// How do you read a value that sits inside an object inside another object?

// ---- EXPLANATION ----
// When an object contains another object, you chain dots to go deeper: a.b.c.
// Each dot is one step — first a is evaluated, then its b, then that b's c.
// If there's an array inside, you can mix in an index too: a.list[0].name.
// If any step in the chain is undefined, the next dot throws an error — keep that in mind.

// ---- CODE ----
const companyProfile = {
  name: "TechCorp",
  address: {
    city: "Bengaluru",
    pin: 560001,
  },
  founders: [{ name: "Meera" }, { name: "Karan" }],
};

console.log("city =", companyProfile.address.city);
console.log("pin =", companyProfile.address.pin);
console.log("first founder =", companyProfile.founders[0].name);
console.log("second founder =", companyProfile.founders[1].name);

// ---- OUTPUT ----
// city = Bengaluru
// pin = 560001
// first founder = Meera
// second founder = Karan

// ---- ANSWER ----
// Chain dots or brackets to go one step deeper at a time: obj.inner.key.
