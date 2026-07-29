/* =============================================================
   15-Classes-OOP / 07-prototypes-behind-classes / Q13
   ============================================================= */

// ---- QUESTION ----
// What happens if you assign a method directly on one instance that already exists on the prototype?

// ---- EXPLANATION ----
// The assignment creates an OWN property on that one instance, which shadows the
// prototype version for that instance only.
// Every other instance keeps using the shared prototype method, because nothing on
// the prototype was changed.
// Deleting the own property removes the shadow and the prototype method becomes
// visible again.
// The trap is thinking you patched the class -> you patched exactly one object.

// ---- CODE ----
class Kettle {
  boil() {
    return "boiling normally";
  }
}

const kitchenKettle = new Kettle();
const officeKettle = new Kettle();

console.log("both start the same:", kitchenKettle.boil(), "/", officeKettle.boil());

officeKettle.boil = function () {
  return "boiling in office mode";
};

console.log("kitchen kettle:", kitchenKettle.boil());
console.log("office kettle:", officeKettle.boil());
console.log("office owns boil?", officeKettle.hasOwnProperty("boil"));
console.log("kitchen owns boil?", kitchenKettle.hasOwnProperty("boil"));
console.log("prototype method untouched:", Kettle.prototype.boil.call(officeKettle));

delete officeKettle.boil;
console.log("after deleting the shadow:", officeKettle.boil());

// ---- OUTPUT ----

// ---- ANSWER ----
// An own property hides the prototype's version for that single instance, and
// deleting it uncovers the shared method again.
