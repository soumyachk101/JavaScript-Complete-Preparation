/* =============================================================
   15-Classes-OOP / 03-methods-and-this / Q02
   ============================================================= */

// ---- QUESTION ----
// Where does a class method actually live: on each instance or on the prototype?

// ---- EXPLANATION ----
// Methods are stored once on the class prototype, and every instance reaches them
// by lookup through its prototype link.
// That is why Object.keys of an instance shows only fields, never methods.
// The trap is thinking each object carries its own copy -> a thousand instances
// still share exactly one function.

// ---- CODE ----
class Rectangle {
  constructor(widthValue, heightValue) {
    this.widthValue = widthValue;
    this.heightValue = heightValue;
  }

  computeArea() {
    return this.widthValue * this.heightValue;
  }
}

const firstRectangle = new Rectangle(3, 4);
const secondRectangle = new Rectangle(10, 2);

console.log("own keys of an instance:", Object.keys(firstRectangle));
console.log("does the instance own computeArea?", firstRectangle.hasOwnProperty("computeArea"));
console.log("is computeArea on the prototype?", Rectangle.prototype.hasOwnProperty("computeArea"));
console.log("both instances share one function:", firstRectangle.computeArea === secondRectangle.computeArea);
console.log("areas:", firstRectangle.computeArea(), secondRectangle.computeArea());

// ---- OUTPUT ----
// own keys of an instance: [ 'widthValue', 'heightValue' ]
// does the instance own computeArea? false
// is computeArea on the prototype? true
// both instances share one function: true
// areas: 12 20

// ---- ANSWER ----
// Class methods live on the prototype and are shared by every instance, so they
// never show up as own properties.
