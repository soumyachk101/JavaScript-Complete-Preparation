/* =============================================================
   15-Classes-OOP / 02-constructor-and-fields / Q10
   ============================================================= */

// ---- QUESTION ----
// Does every instance get its own copy of a field that holds an array?

// ---- EXPLANATION ----
// Yes. A field initialiser is re-evaluated for every instance, so `items = []`
// creates a brand new array each time.
// That is exactly what you want -> two carts must not share one list.
// The trap is putting the array on the class or on the prototype instead, because
// then every instance really would push into the same array.

// ---- CODE ----
class ShoppingBasket {
  itemNames = [];

  addItem(itemName) {
    this.itemNames.push(itemName);
  }
}

const basketOne = new ShoppingBasket();
const basketTwo = new ShoppingBasket();

basketOne.addItem("Rice");
basketOne.addItem("Tea");
basketTwo.addItem("Soap");

console.log("basket one:", basketOne.itemNames);
console.log("basket two:", basketTwo.itemNames);
console.log("same array?", basketOne.itemNames === basketTwo.itemNames);

const sharedListByMistake = { itemNames: [] };
const copyOne = Object.create(sharedListByMistake);
const copyTwo = Object.create(sharedListByMistake);
copyOne.itemNames.push("leaked");
console.log("shared prototype array leaks:", copyTwo.itemNames);

// ---- OUTPUT ----
// basket one: [ 'Rice', 'Tea' ]
// basket two: [ 'Soap' ]
// same array? false
// shared prototype array leaks: [ 'leaked' ]

// ---- ANSWER ----
// Field initialisers run per instance, so each object gets a fresh array instead
// of sharing one.
