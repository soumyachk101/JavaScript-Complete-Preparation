/* =============================================================
   02-DataTypes / 01-types-overview / Q10
   ============================================================= */

// ---- QUESTION ----
// When should you deliberately use null?

// ---- EXPLANATION ----
// Use null when you want to say "there is intentionally nothing here right
// now" - no item selected, no user logged in, a search that found nothing.
// Reading it back later tells the next developer the emptiness was a decision,
// not an oversight. Several browser APIs also return null on purpose, for
// example document.getElementById when no element matches.

// ---- CODE ----
let selectedProduct = null;              // nothing selected yet
console.log("before selection:", selectedProduct);

selectedProduct = { name: "Laptop", price: 55000 };
console.log("after selection:", selectedProduct.name);

selectedProduct = null;                  // cleared on purpose
console.log("after clearing:", selectedProduct);

function findUserById(userList, wantedId) {
  const found = userList.find((user) => user.id === wantedId);
  return found ?? null;                  // explicit "not found"
}

const userList = [{ id: 1, name: "Soumya" }];
console.log("found   :", findUserById(userList, 1));
console.log("not found:", findUserById(userList, 99));

// ---- OUTPUT ----
// before selection: null
// after selection: Laptop
// after clearing: null
// found   : { id: 1, name: 'Soumya' }
// not found: null

// ---- ANSWER ----
// Use null to mark deliberate emptiness - nothing selected, nothing found,
// cleared on purpose.
