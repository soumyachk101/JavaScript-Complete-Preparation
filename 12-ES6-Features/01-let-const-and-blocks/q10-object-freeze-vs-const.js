/* =============================================================
   12-ES6-Features / 01-let-const-and-blocks / Q10
   ============================================================= */

// ---- QUESTION ----
// How does Object.freeze differ from const, and what does "shallow freeze"
// mean?

// ---- EXPLANATION ----
// const locks the name; Object.freeze locks the object's own properties so they
// cannot be added, removed or changed.
// The two are complementary, and real protection usually means using both on
// the same value.
// A failed write on a frozen object is silently ignored in sloppy mode but
// throws a TypeError in strict mode, which is another reason to prefer strict
// code.
// Object.freeze is shallow: it freezes one level, so a nested object or array
// inside it is still fully mutable.
// The trap is freezing a config object and assuming the arrays inside it are
// protected too.

// ---- CODE ----
const settings = Object.freeze({ theme: "dark", fontSize: 14 });

settings.fontSize = 20;
delete settings.theme;
console.log("sloppy writes on a frozen object are ignored:", settings);
console.log("isFrozen:", Object.isFrozen(settings));

function writeInStrictMode(target) {
  "use strict";
  target.fontSize = 20;
}

try {
  writeInStrictMode(settings);
} catch (error) {
  console.log("strict write on a frozen object ->", error.constructor.name + ":", error.message);
}

const profile = Object.freeze({ name: "Ada", tags: ["admin"] });
profile.tags.push("owner");
console.log("freeze is shallow, the nested array changed:", profile.tags);

let unfrozenButNamed = { count: 1 };
unfrozenButNamed = { count: 2 };
console.log("let plus freeze-free object can be rebound:", unfrozenButNamed);

// ---- OUTPUT ----
// sloppy writes on a frozen object are ignored: { theme: 'dark', fontSize: 14 }
// isFrozen: true
// strict write on a frozen object -> TypeError: Cannot assign to read only property 'fontSize' of object '#<Object>'
// freeze is shallow, the nested array changed: [ 'admin', 'owner' ]
// let plus freeze-free object can be rebound: { count: 2 }

// ---- ANSWER ----
// const protects the binding and Object.freeze protects the object's own
// properties one level deep, so use both for anything you really want fixed.
