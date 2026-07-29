/* =============================================================
   06-Functions / 04-scope-and-closure / Q24
   ============================================================= */

// ---- QUESTION ----
// How does the revealing module pattern use an IIFE and closure to expose only some functions while keeping the rest private?

// ---- BEKKHA (Bangla) ----
// Revealing module pattern e ekta IIFE chaliye tar bhitorer sob variable/function private rakha hoy.
// Ses e shudhu jegulo baire dorkar segulo ekta object e "reveal" kore return kora hoy.
// Baki sob - internal helper, raw data - closure er bhitor lukono thake, tai keu bhul kore change korte pare na.
// Common bug: private array take direct return kore dewa -> baire theke push/pop kore state noshto kore fela jay.
// Tai copy (slice) return kora ba shudhu function return kora nirapod.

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

// ---- UTTOR (short answer) ----
// IIFE er bhitor sob private thake, shudhu return kora function gulo public - eta i revealing module pattern.
