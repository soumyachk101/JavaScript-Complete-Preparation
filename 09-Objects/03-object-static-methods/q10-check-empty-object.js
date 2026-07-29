/* =============================================================
   09-Objects / 03-object-static-methods / Q10
   ============================================================= */

// ---- QUESTION ----
// How do you correctly check whether an object is empty?

// ---- BEKKHA (Bangla) ----
// {} === {} kokhono true noy - duita alada reference. Tai equality diye check kora jabe na.
// Thik rasta: Object.keys(obj).length === 0.
// if (obj) check-o kaj kore na, karon khali object-o truthy.
// JSON.stringify(obj) === "{}" kaj kore kintu slow ar undefined value-te miththa bole.

// ---- CODE ----
const emptyBasket = {};
const filledBasket = { apple: 2 };

console.log("if(obj) truthy? ->", Boolean(emptyBasket));
console.log("{} === {} ->", emptyBasket === {});
console.log("keys length khali =", Object.keys(emptyBasket).length === 0);
console.log("keys length bhora =", Object.keys(filledBasket).length === 0);

const trickyObject = { maybe: undefined };
console.log("undefined value wala khali noy ->", Object.keys(trickyObject).length === 0);
console.log("kintu JSON bole =", JSON.stringify(trickyObject));

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// Khali kina bujhte Object.keys(obj).length === 0 use koro, === {} kokhono noy.
