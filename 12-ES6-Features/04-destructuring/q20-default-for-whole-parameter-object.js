/* =============================================================
   12-ES6-Features / 04-destructuring / Q20
   ============================================================= */

// ---- QUESTION ----
// Why does a destructured parameter need its own = {} default, separate from
// the defaults given to its individual fields?

// ---- EXPLANATION ----
// { host, port = 80 } = {} attaches two different defaults to two different
// things: port = 80 covers a missing field inside the object, while = {} at
// the very end covers a missing object argument entirely.
// Destructuring first needs something to destructure - if the function is
// called with zero arguments, the parameter's value is undefined, and
// undefined cannot be destructured no matter what the inner field defaults
// say.
// The trailing = {} fires exactly like any other parameter default: only when
// the argument itself is undefined, which is exactly the "caller passed
// nothing" case.
// The trap is adding field-level defaults and assuming they protect a
// no-argument call too - they only protect fields inside an object that
// exists.

// ---- CODE ----
function connectWithoutObjectDefault({ host, port = 80 }) {
  console.log("connecting to", host, "port", port);
}

function connectWithObjectDefault({ host = "localhost", port = 80 } = {}) {
  console.log("connecting to", host, "port", port);
}

// calling with a partial object works the same for both versions
connectWithoutObjectDefault({ host: "db.internal" });
connectWithObjectDefault({ host: "db.internal" });

// calling with zero arguments only survives when the whole object defaults
try {
  connectWithoutObjectDefault();
} catch (error) {
  console.log("no = {} default, calling with nothing throws:", error.constructor.name);
}

connectWithObjectDefault();

// ---- OUTPUT ----
// connecting to db.internal port 80
// connecting to db.internal port 80
// no = {} default, calling with nothing throws: TypeError
// connecting to localhost port 80

// ---- ANSWER ----
// Field defaults like port = 80 only fill in missing keys of an object that
// was actually passed; add = {} after the whole pattern so a call with zero
// arguments still has an empty object to destructure instead of undefined.
