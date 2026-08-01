/* =============================================================
   15-Classes-OOP / 06-encapsulation-and-private / Q11
   ============================================================= */

// ---- QUESTION ----
// Do private fields show up when you loop over an object's properties?

// ---- EXPLANATION ----
// for...in and Object.keys() (and Object.entries(), Object.values()) only
// ever see normal enumerable own properties -> private fields are not that
// kind of property, so they are skipped entirely, the same way they are
// skipped by JSON.stringify.
// This means a class can mix public and private fields freely, and any code
// that enumerates "all the properties" only ever sees the public ones.
// The trap is assuming a private field is just an enumerable property with a
// weird name -> it is a fundamentally different, non-enumerable kind of
// storage.

// ---- CODE ----
class Session {
  #token;

  constructor(username, token) {
    this.username = username;
    this.#token = token;
  }
}

const session = new Session("soumya", "secret-token-value");

console.log("Object.keys only shows the public field:", Object.keys(session));

const collected = [];
for (const key in session) {
  collected.push(key);
}
console.log("for...in only visits the public field too:", collected);

// ---- OUTPUT ----
// Object.keys only shows the public field: [ 'username' ]
// for...in only visits the public field too: [ 'username' ]

// ---- ANSWER ----
// Private fields are not enumerable properties at all, so for...in and
// Object.keys() never see them, only the class's public fields.
