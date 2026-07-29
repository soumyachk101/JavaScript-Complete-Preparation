/* =============================================================
   09-Objects / 02-methods-and-this / Q18
   ============================================================= */

// ---- QUESTION ----
// What does Object.keys() and typeof show for a getter property?

// ---- BEKKHA (Bangla) ----
// Getter Object.keys()-e normal key-r motoi ashe, function bole alada dekhay na.
// typeof obj.getterName dile getter chole ar tar RESULT-er type ashe.
// Chena upay: Object.getOwnPropertyDescriptor-e value-r bodle get/set thake.
// Ar bracket lagale TypeError - karon result function noy.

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
console.log("descriptor-e get ache? ->", typeof areaDescriptor.get === "function");
console.log("descriptor-e value ache? ->", "value" in areaDescriptor);

try {
  rectangleShape.area();
} catch (bracketError) {
  console.log("bracket dile =", bracketError.constructor.name);
}

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// Getter normal key-r moto dekhay; descriptor-e value nei, get function thake.
