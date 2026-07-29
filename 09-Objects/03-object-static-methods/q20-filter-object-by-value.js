/* =============================================================
   09-Objects / 03-object-static-methods / Q20
   ============================================================= */

// ---- QUESTION ----
// How do you filter an object and keep only the entries that pass a test?

// ---- BEKKHA (Bangla) ----
// Object-er nijer filter method nei. Tai entries diye array banao, array-r filter
// chalao, tarpor fromEntries diye abar object banao.
// filter-er callback-e [key, value] destructure kore nile porte sohoj hoy.
// Ei pattern ekbar sikhle object-er upor map/filter/sort shob kora jay.

// ---- CODE ----
const productStock = { pen: 0, book: 12, bag: 3, mouse: 0 };

const inStockOnly = Object.fromEntries(
  Object.entries(productStock).filter(([itemName, quantity]) => quantity > 0)
);
console.log("stock ache =", inStockOnly);

const outOfStockNames = Object.entries(productStock)
  .filter(([, quantity]) => quantity === 0)
  .map(([itemName]) => itemName);
console.log("stock nei =", outOfStockNames);

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// entries -> filter -> fromEntries: object filter korar standard pattern.
