/* =============================================================
   09-Objects / 03-object-static-methods / Q21
   ============================================================= */

// ---- QUESTION ----
// How do you transform every value of an object while keeping the same keys?

// ---- BEKKHA (Bangla) ----
// entries -> map -> fromEntries. map-er bhitor [key, notunValue] ferot dao.
// Key ta na palte sudhu value palte hobe, tai key ta hubohu pass kore dao.
// Bhule key ta na dile object-e undefined key dhuke jabe.
// Ei ke onek bhashay "mapValues" bola hoy, JS-e built-in nei tai nije likhte hoy.

// ---- CODE ----
const priceInRupees = { pen: 20, book: 150, bag: 900 };

const priceWithGst = Object.fromEntries(
  Object.entries(priceInRupees).map(([itemName, price]) => [itemName, price * 1.18])
);
console.log("GST soho =", priceWithGst);

const upperCaseKeys = Object.fromEntries(
  Object.entries(priceInRupees).map(([itemName, price]) => [itemName.toUpperCase(), price])
);
console.log("key upper case =", upperCaseKeys);

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// entries -> map([k, v] -> [k, notunV]) -> fromEntries diye value transform koro.
