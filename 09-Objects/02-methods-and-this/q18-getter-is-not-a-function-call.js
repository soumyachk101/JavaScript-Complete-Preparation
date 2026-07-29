/* =============================================================
   09-Objects / 02-methods-and-this / Q18
   ============================================================= */

// ---- QUESTION ----
// What does Object.keys() and typeof show for a getter property?

// ---- EXPLANATION ----
// A getter shows up in Object.keys() just like a normal key, with no
// special indication that it's a function.
// typeof obj.getterName runs the getter and gives the type of its RESULT.
// One way to tell: Object.getOwnPropertyDescriptor shows get/set instead of a value.
// And adding parentheses throws a TypeError, since the result isn't a function.

// ---- CODE ----
const rectangleShape = {
  width: 5,
  height: 4,
  get area() {
    return this.width * this.height;
  },
};

console.log("keys =", Object.keys(rectangleShape));
console.log("typeof area =", typeof rectangleShape.area);
const areaDescriptor = Object.getOwnPropertyDescriptor(rectangleShape, "area");
console.log("descriptor has get? ->", typeof areaDescriptor.get === "function");
console.log("descriptor has value? ->", "value" in areaDescriptor);

try {
  rectangleShape.area();
} catch (bracketError) {
  console.log("calling it with () gives =", bracketError.constructor.name);
}

// ---- OUTPUT ----
// keys = [ 'width', 'height', 'area' ]
// typeof area = number
// descriptor has get? -> true
// descriptor has value? -> false
// calling it with () gives = TypeError

// ---- ANSWER ----
// A getter shows up like a normal key; its descriptor has no value, but has a get function.
