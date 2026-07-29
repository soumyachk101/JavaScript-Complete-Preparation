/* =============================================================
   09-Objects / 01-object-basics / Q07
   ============================================================= */

// ---- QUESTION ----
// How do you add a brand-new property to an object after it has been created?

// ---- BEKKHA (Bangla) ----
// Ekta key-te assign korlei jodi key-ta age na thake, JS notun property banie dey.
// Alada kono "add" method lage na. Dot ba bracket duitoi cholbe.
// Notun property object-er sesh-e jog hoy (string key hole insertion order).
// const diye declare kora object-eo property add kora jay, karon object-ta mutable.

// ---- CODE ----
const orderSummary = {
  orderId: "ORD-1001",
  total: 1200,
};

orderSummary.customerName = "Soumya";
orderSummary["couponCode"] = "SAVE10";

console.log("notun object =", orderSummary);
console.log("koyta key ekhon =", Object.keys(orderSummary).length);

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// Notun key-te assign korlei property toiri hoy; const object-eo eta cholе.
