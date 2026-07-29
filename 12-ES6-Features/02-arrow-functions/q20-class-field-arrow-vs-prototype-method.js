/* =============================================================
   12-ES6-Features / 02-arrow-functions / Q20
   ============================================================= */

// ---- QUESTION ----
// Why does a class field written as an arrow survive being passed as a callback
// while a prototype method does not?

// ---- EXPLANATION ----
// A normal class method lives on the prototype and is shared by every instance;
// its this comes from the call, so instance.method passed by name loses it.
// Class bodies are always strict mode, so the detached call gets this ===
// undefined and reading a property throws a TypeError instead of failing quietly.
// A class field holding an arrow is created per instance inside the constructor,
// where this is already the instance, so it stays bound wherever you pass it.
// The trade-off: one function object per instance instead of one shared on the
// prototype, and it is not on the prototype so subclasses cannot call super on it.

// ---- CODE ----
class ClickCounter {
  constructor(label) {
    this.label = label;
    this.count = 0;
  }
  bumpPrototypeMethod() {
    this.count += 1;
    return this.label + " -> " + this.count;
  }
  bumpFieldArrow = () => {
    this.count += 1;
    return this.label + " -> " + this.count;
  };
}

const runCallback = (callback) => callback();
const counter = new ClickCounter("clicks");

console.log("called on instance:", counter.bumpPrototypeMethod());
console.log("field as callback :", runCallback(counter.bumpFieldArrow));

try {
  console.log(runCallback(counter.bumpPrototypeMethod));
} catch (error) {
  console.log("method as callback ->", error.constructor.name);
  console.log("message            ->", error.message);
}

const own = (name) => Object.prototype.hasOwnProperty.call(counter, name);
console.log("field is own property?  ", own("bumpFieldArrow"));
console.log("method is own property? ", own("bumpPrototypeMethod"));
console.log("final count:", counter.count);

// ---- OUTPUT ----
// called on instance: clicks -> 1
// field as callback : clicks -> 2
// method as callback -> TypeError
// message            -> Cannot read properties of undefined (reading 'count')
// field is own property?   true
// method is own property?  false
// final count: 2

// ---- ANSWER ----
// A class field arrow is created per instance with this already bound, so it can
// be passed anywhere; a prototype method must be called on the object or bound.
