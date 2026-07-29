/* =============================================================
   09-Objects / 05-nested-objects-and-json / Q13
   ============================================================= */

// ---- QUESTION ----
// How do you keep only some keys when stringifying?

// ---- EXPLANATION ----
// Pass an array of key names as the second argument (the replacer). Only those
// keys survive, in the order you listed them.
// Real-world use: stripping secrets such as a password before logging an object.
// The common trap: the filter applies at EVERY level, not just the top. A key
// you did not list is dropped inside nested objects too, and an unlisted key
// that holds a nested object removes that whole branch.

// ---- CODE ----
const accountRecord = {
  userName: "soumya",
  password: "secret123",
  email: "soumya@example.com",
  profile: { userName: "soumya", bio: "developer", password: "secret123" },
};

console.log("everything:", JSON.stringify(accountRecord));
console.log("safe keys only:", JSON.stringify(accountRecord, ["userName", "email"]));
console.log("keeping the branch:", JSON.stringify(accountRecord, ["profile", "bio"]));
console.log("order follows the list:", JSON.stringify(accountRecord, ["email", "userName"]));

console.log("arrays ignore the key filter:", JSON.stringify({ list: [1, 2, 3] }, ["list"]));

// ---- OUTPUT ----
// everything: {"userName":"soumya","password":"secret123","email":"soumya@example.com","profile":{"userName":"soumya","bio":"developer","password":"secret123"}}
// safe keys only: {"userName":"soumya","email":"soumya@example.com"}
// keeping the branch: {"profile":{"bio":"developer"}}
// order follows the list: {"email":"soumya@example.com","userName":"soumya"}
// arrays ignore the key filter: {"list":[1,2,3]}

// ---- ANSWER ----
// Give JSON.stringify an array of key names as the second argument; it keeps
// only those keys, at every nesting level, in the listed order.
