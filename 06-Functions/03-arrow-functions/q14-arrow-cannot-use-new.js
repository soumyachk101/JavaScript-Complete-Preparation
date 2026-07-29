/* =============================================================
   06-Functions / 03-arrow-functions / Q14
   ============================================================= */

// ---- QUESTION ----
// What happens if you try to use an arrow function as a constructor with the `new` keyword?

// ---- BEKKHA (Bangla) ----
// `new` kaj korar jonno function er ekta [[Construct]] internal method lagey.
// Arrow function e seta nei -- tar nijer `this` nei, prototype nei, tai constructor hote pare na.
// `new ArrowFn()` likhle sathe sathe TypeError: X is not a constructor.
// Common bug: purono code e `function Person(){}` ke arrow e convert kore fela --
// tokhon `new Person()` bhenge jay. Object banate hole normal function ba `class` use koro.

// ---- CODE ----
function NormalUser(userName) {
  this.userName = userName;
}
const ArrowUser = (userName) => {
  this.userName = userName;
};

const normalInstance = new NormalUser("Soumya");
console.log("normal constructor works:", normalInstance.userName);

try {
  const arrowInstance = new ArrowUser("Soumya");
  console.log("this line never runs:", arrowInstance);
} catch (err) {
  console.log("caught error name:", err.name);
  console.log("caught error message:", err.message);
}

// ---- OUTPUT ----
// normal constructor works: Soumya
// caught error name: TypeError
// caught error message: ArrowUser is not a constructor

// ---- UTTOR (short answer) ----
// Arrow function ke `new` diye call kora jay na, TypeError: not a constructor ashe.
// Object banate hole normal function ba class use koro.
