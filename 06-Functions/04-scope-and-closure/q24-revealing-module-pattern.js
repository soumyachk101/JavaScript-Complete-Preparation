/* =============================================================
   06-Functions / 04-scope-and-closure / Q24
   ============================================================= */

// ---- QUESTION ----
// How does the revealing module pattern use an IIFE and closure to expose only some functions while keeping the rest private?

// ---- EXPLANATION ----
// In the revealing module pattern, an IIFE is run and all variables/functions inside it stay private.
// At the end, only the ones needed outside are "revealed" through an object that's returned.
// Everything else - internal helpers, raw data - stays hidden inside the closure, so no one can accidentally change it.
// Common bug: returning a private array directly -> then it can be
// pushed/popped from outside, corrupting the state.
// So returning a copy (slice) or only returning functions is safer.

// ---- CODE ----
const shoppingCartModule = (function () {
  const cartItemList = [];
  let totalPrice = 0;

  function formatMoney(amountValue) {
    return "Rs " + amountValue;
  }

  function addItem(itemName, itemPrice) {
    cartItemList.push({ itemName: itemName, itemPrice: itemPrice });
    totalPrice = totalPrice + itemPrice;
    return "added " + itemName + " for " + formatMoney(itemPrice);
  }

  function getItemCount() {
    return cartItemList.length;
  }

  function getTotal() {
    return formatMoney(totalPrice);
  }

  function listItems() {
    return cartItemList.map(function (cartItem) {
      return cartItem.itemName;
    });
  }

  return {
    addItem: addItem,
    getItemCount: getItemCount,
    getTotal: getTotal,
    listItems: listItems
  };
})();

console.log(shoppingCartModule.addItem("Laptop", 60000));
console.log(shoppingCartModule.addItem("Mouse", 800));
console.log("item count ->", shoppingCartModule.getItemCount());
console.log("total ->", shoppingCartModule.getTotal());
console.log("items ->", shoppingCartModule.listItems());

console.log("formatMoney exposed? ->", shoppingCartModule.formatMoney === undefined);
console.log("cartItemList exposed? ->", shoppingCartModule.cartItemList === undefined);

shoppingCartModule.listItems().push("Free TV");
console.log("outside push did not change module ->", shoppingCartModule.getItemCount());

// ---- OUTPUT ----
// added Laptop for Rs 60000
// added Mouse for Rs 800
// item count -> 2
// total -> Rs 60800
// items -> [ 'Laptop', 'Mouse' ]
// formatMoney exposed? -> true
// cartItemList exposed? -> true
// outside push did not change module -> 2

// ---- ANSWER ----
// Everything stays private inside an IIFE, only the returned functions are public - this is the revealing module pattern.
