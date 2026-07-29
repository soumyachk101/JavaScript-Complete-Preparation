/* =============================================================
   15-Classes-OOP / 07-prototypes-behind-classes / Q20
   ============================================================= */

// ---- QUESTION ----
// How would you implement the instanceof operator yourself using Object.getPrototypeOf?

// ---- EXPLANATION ----
// `value instanceof SomeClass` simply walks the value's prototype chain and asks at
// every step whether that link is `SomeClass.prototype`.
// It returns true on the first match and false once the walk reaches null, which is
// why a subclass instance is also an instance of its parent.
// This also explains why instanceof answers questions about the CHAIN, not about
// which constructor ran.
// The trap is expecting it to work across realms (say an array from an iframe) ->
// different realm means a different Array.prototype object.

// ---- CODE ----
class Shape {}
class Rectangle extends Shape {}
class Square extends Rectangle {}

function isInstanceOf(candidateValue, constructorFunction) {
  if (candidateValue === null || typeof candidateValue !== "object") return false;
  let currentLink = Object.getPrototypeOf(candidateValue);
  while (currentLink !== null) {
    if (currentLink === constructorFunction.prototype) return true;
    currentLink = Object.getPrototypeOf(currentLink);
  }
  return false;
}

const smallSquare = new Square();

console.log("hand made, Square:", isInstanceOf(smallSquare, Square), "/ real:", smallSquare instanceof Square);
console.log("hand made, Rectangle:", isInstanceOf(smallSquare, Rectangle), "/ real:", smallSquare instanceof Rectangle);
console.log("hand made, Shape:", isInstanceOf(smallSquare, Shape), "/ real:", smallSquare instanceof Shape);
console.log("hand made, Object:", isInstanceOf(smallSquare, Object), "/ real:", smallSquare instanceof Object);
console.log("hand made, Array:", isInstanceOf(smallSquare, Array), "/ real:", smallSquare instanceof Array);
console.log("primitives are never instances:", isInstanceOf("text", String), "/ real:", "text" instanceof String);

// ---- OUTPUT ----

// ---- ANSWER ----
// instanceof is a loop over the prototype chain comparing each link to
// Constructor.prototype, which is why it is true for every ancestor class.
