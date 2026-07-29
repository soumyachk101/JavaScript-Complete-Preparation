/* =============================================================
   09-Objects / 02-methods-and-this / Q06
   ============================================================= */

// ---- QUESTION ----
// Why does an arrow function used as an object method fail to see the object's data?

// ---- EXPLANATION ----
// An arrow function has no this of its own. It borrows this from the enclosing scope.
// An object literal doesn't create a new this scope, so an arrow method's
// this ends up being the module/global this — not the object. As a
// result, this.name comes back undefined.
// Rule: never write an arrow function as an object's method.

// ---- CODE ----
const musicPlayer = {
  trackName: "Morning Light",
  normalMethod() {
    return "Normal: " + this.trackName;
  },
  arrowMethod: () => {
    return "Arrow: " + (this === undefined ? "this is undefined" : this.trackName);
  },
};

console.log(musicPlayer.normalMethod());
console.log(musicPlayer.arrowMethod());
console.log("arrow's this isn't the object ->", musicPlayer.trackName !== undefined);

// ---- OUTPUT ----
// Normal: Morning Light
// Arrow: undefined
// arrow's this isn't the object -> true

// ---- ANSWER ----
// An arrow function has no this of its own, so using it as an object method won't see the object's data.
